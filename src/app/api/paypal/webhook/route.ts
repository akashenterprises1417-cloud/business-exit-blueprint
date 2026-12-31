
import { NextRequest, NextResponse } from 'next/server'


export async function POST(request: NextRequest) {
  if (
    process.env.NODE_ENV !== 'development' ||
    process.env.PAYPAL_WEBHOOK_MOCK !== 'true'
  ) {
    return NextResponse.json(
      { error: 'Mock webhook is disabled.' },
      { status: 403 }
    )
  }

  try {
    const event = await request.json()

    if (
      !event ||
      typeof event !== 'object' ||
      typeof event.id !== 'string' ||
      typeof event.event_type !== 'string' ||
      !event.id.trim() ||
      !event.event_type.trim()
    ) {
      return NextResponse.json(
        { error: 'Invalid mock event structure.' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        mode: 'mock-only',
        received: true,
        eventId: event.id,
        eventType: event.event_type,
        paymentUpdated: false,
      },
      { status: 202 }
    )
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON payload.' },
      { status: 400 }
    )
  }
}
