'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'

export default function CheckoutForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [paymentComplete, setPaymentComplete] = useState(false)
  const captureStarted = useRef(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const paymentStatus = params.get('paypal')
    const orderId = params.get('orderId')
    const paypalOrderId = params.get('token')

    if (paymentStatus === 'cancel') {
      setMessage('Sandbox checkout was cancelled. No payment was confirmed.')
      return
    }

    if (paymentStatus !== 'success') return

    if (!orderId || !paypalOrderId) {
      setMessage('Payment return details are incomplete. Please contact support.')
      return
    }

    if (captureStarted.current) return
    captureStarted.current = true
    setLoading(true)
    setMessage('Verifying your Sandbox payment securely...')

    fetch('/api/paypal/capture-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, paypalOrderId }),
    })
      .then(async (response) => {
        const result = await response.json()

        if (!response.ok || result.success !== true) {
          throw new Error(result.error || 'Payment verification failed.')
        }

        setPaymentComplete(true)
        setMessage('Sandbox payment verified successfully.')
      })
      .catch((error: unknown) => {
        setMessage(
          error instanceof Error
            ? error.message
            : 'Unable to verify payment. Please contact support.'
        )
      })
      .finally(() => setLoading(false))
  }, [])

  async function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('/api/paypal/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const result = await response.json()

      if (!response.ok || !result.approvalUrl) {
        throw new Error(result.error || 'Unable to start checkout.')
      }

      window.location.assign(result.approvalUrl)
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Checkout could not be started.'
      )
      setLoading(false)
    }
  }

  return (
    <div className="mt-7">
      {paymentComplete ? (
        <div className="rounded-xl border border-green-500/40 bg-green-500/10 p-5">
          <h2 className="font-semibold text-green-300">
            Sandbox payment verified
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Your test order has been marked as paid. This is a Sandbox test,
            not a real payment.
          </p>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="space-y-4">
          <label htmlFor="checkout-email" className="block text-sm font-medium text-slate-200">
            Email address
          </label>

          <input
            id="checkout-email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Please wait...' : 'Continue to PayPal Sandbox'}
          </button>
        </form>
      )}

      {message && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-slate-800 p-4 text-sm text-slate-300"
        >
          {message}
        </p>
      )}
    </div>
  )
}
