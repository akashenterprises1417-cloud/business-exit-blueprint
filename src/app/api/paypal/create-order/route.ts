import { NextRequest, NextResponse } from 'next/server'
import { CheckoutPaymentIntent } from '@paypal/paypal-server-sdk'
import { getPayPalOrdersController } from '@/lib/paypal'
import { supabaseAdmin } from '@/lib/supabase-admin'


const PRODUCT_PRICE_CENTS = 199700

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const email =
      typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

    if (!configuredUrl) {
      return NextResponse.json(
        { error: 'Checkout return URL is not configured.' },
        { status: 500 }
      )
    }

    const siteUrl = new URL(configuredUrl)

    if (
      siteUrl.protocol !== 'https:' &&
      siteUrl.hostname !== 'localhost'
    ) {
      return NextResponse.json(
        { error: 'Invalid checkout site URL configuration.' },
        { status: 500 }
      )
    }

    const { data: order, error: insertError } = await supabaseAdmin
      .from('orders')
      .insert({
        customer_email: email,
        amount_cents: PRODUCT_PRICE_CENTS,
        currency: 'USD',
        status: 'pending',
        payment_provider: 'paypal',
      })
      .select('id')
      .single()

    if (insertError || !order) {
      console.error('Order insert failed:', insertError)
      return NextResponse.json(
        { error: 'Unable to create order.' },
        { status: 500 }
      )
    }

    try {
      const controller = getPayPalOrdersController()

      const response = await controller.createOrder({
        body: {
          intent: CheckoutPaymentIntent.Capture,
          purchaseUnits: [
            {
              customId: order.id,
              description: 'Venture Exit Pro Digital Product',
              amount: {
                currencyCode: 'USD',
                value: '1997.00',
              },
            },
          ],
          applicationContext: {
            returnUrl: `${siteUrl.origin}/checkout?paypal=success&orderId=${encodeURIComponent(order.id)}`,
            cancelUrl: `${siteUrl.origin}/checkout?paypal=cancel&orderId=${encodeURIComponent(order.id)}`,
          },
        },
      })

      const paypalOrder = response.result
      const paypalOrderId = paypalOrder.id
      const approvalUrl = paypalOrder.links?.find(
        (link) => link.rel === 'approve' || link.rel === 'payer-action'
      )?.href

      if (!paypalOrderId || !approvalUrl) {
        throw new Error('PayPal did not return a valid approval URL.')
      }

      const { error: updateError } = await supabaseAdmin
        .from('orders')
        .update({ provider_order_id: paypalOrderId })
        .eq('id', order.id)
        .eq('status', 'pending')

      if (updateError) {
        console.error('Order mapping failed:', updateError)
        throw new Error('Unable to save PayPal order mapping.')
      }

      return NextResponse.json({
        orderId: order.id,
        paypalOrderId,
        approvalUrl,
      })
    } catch (paypalError) {
      await supabaseAdmin
        .from('orders')
        .update({ status: 'failed' })
        .eq('id', order.id)
        .eq('status', 'pending')

      throw paypalError
    }
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json(
      { error: 'Unable to start Sandbox checkout.' },
      { status: 500 }
    )
  }
}
