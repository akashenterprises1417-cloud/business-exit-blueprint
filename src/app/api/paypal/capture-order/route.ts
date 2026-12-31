import { NextRequest, NextResponse } from 'next/server'
import { getPayPalOrdersController } from '@/lib/paypal'
import { supabaseAdmin } from '@/lib/supabase-admin'


const EXPECTED_AMOUNT = '1997.00'
const EXPECTED_CURRENCY = 'USD'

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const orderId =
      typeof payload.orderId === 'string' ? payload.orderId.trim() : ''
    const paypalOrderId =
      typeof payload.paypalOrderId === 'string'
        ? payload.paypalOrderId.trim()
        : ''

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderId) ||
      !paypalOrderId
    ) {
      return NextResponse.json(
        { error: 'Valid order details are required.' },
        { status: 400 }
      )
    }

    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .select('id, status, amount_cents, currency, provider_order_id, provider_payment_id')
      .eq('id', orderId)
      .eq('payment_provider', 'paypal')
      .maybeSingle()

    if (orderError) {
      console.error('Order lookup failed:', orderError)
      return NextResponse.json(
        { error: 'Unable to verify order.' },
        { status: 500 }
      )
    }

    if (!order) {
      return NextResponse.json(
        { error: 'Order not found.' },
        { status: 404 }
      )
    }

    if (order.provider_order_id !== paypalOrderId) {
      return NextResponse.json(
        { error: 'PayPal order does not match this order.' },
        { status: 403 }
      )
    }

    if (order.status === 'paid') {
      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        orderId: order.id,
        paymentId: order.provider_payment_id,
      })
    }

    if (
      order.status !== 'pending' ||
      order.amount_cents !== 199700 ||
      order.currency !== EXPECTED_CURRENCY
    ) {
      return NextResponse.json(
        { error: 'Order is not eligible for capture.' },
        { status: 409 }
      )
    }

    const controller = getPayPalOrdersController()
    const response = await controller.captureOrder({
      id: order.provider_order_id,
    })

    const capturedOrder = response.result
    const purchaseUnit = capturedOrder.purchaseUnits?.[0]
    const capture = purchaseUnit?.payments?.captures?.[0]

    const validCapture =
      capturedOrder.id === paypalOrderId &&
      capturedOrder.status === 'COMPLETED' &&
      purchaseUnit?.customId === order.id &&
      purchaseUnit?.amount?.currencyCode === EXPECTED_CURRENCY &&
      purchaseUnit?.amount?.value === EXPECTED_AMOUNT &&
      capture?.status === 'COMPLETED' &&
      typeof capture.id === 'string' &&
      capture.id.length > 0 &&
      capture.amount?.currencyCode === EXPECTED_CURRENCY &&
      capture.amount?.value === EXPECTED_AMOUNT

    if (!validCapture) {
      console.error('PayPal capture verification failed:', {
        paypalOrderId,
        paypalStatus: capturedOrder.status,
      })

      return NextResponse.json(
        { error: 'PayPal payment could not be verified.' },
        { status: 402 }
      )
    }

    const paymentId = capture.id!

    const { data: updatedOrder, error: updateError } = await supabaseAdmin
      .from('orders')
      .update({
        status: 'paid',
        provider_payment_id: paymentId,
        paid_at: new Date().toISOString(),
      })
      .eq('id', order.id)
      .eq('status', 'pending')
      .eq('provider_order_id', paypalOrderId)
      .select('id')
      .maybeSingle()

    if (updateError) {
      console.error('Paid order update failed:', updateError)
      return NextResponse.json(
        { error: 'Payment received, but order confirmation needs review.' },
        { status: 500 }
      )
    }

    if (!updatedOrder) {
      const { data: latestOrder } = await supabaseAdmin
        .from('orders')
        .select('status, provider_payment_id')
        .eq('id', order.id)
        .maybeSingle()

      if (latestOrder?.status === 'paid') {
        return NextResponse.json({
          success: true,
          alreadyPaid: true,
          orderId: order.id,
          paymentId: latestOrder.provider_payment_id,
        })
      }

      return NextResponse.json(
        { error: 'Order status changed. Please contact support.' },
        { status: 409 }
      )
    }

    const { error: eventError } = await supabaseAdmin
      .from('payment_events')
      .insert({
        provider: 'paypal',
        provider_event_id: paymentId,
        event_type: 'PAYMENT.CAPTURE.COMPLETED',
        order_id: order.id,
        processed_at: new Date().toISOString(),
      })

    if (eventError) {
      console.error('Payment event logging failed:', eventError)
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      paymentId,
      status: 'paid',
    })
  } catch (error) {
    console.error('Capture order error:', error)
    return NextResponse.json(
      { error: 'Unable to verify Sandbox payment.' },
      { status: 500 }
    )
  }
}
