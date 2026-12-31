import CheckoutForm from './checkout-form'

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-slate-400 hover:text-white">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold">
          Review Your Order
        </h1>

        <p className="mt-3 text-slate-400">
          Review your Venture Exit Pro package.
        </p>

        <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-7">
          <h2 className="text-xl font-semibold">
            Venture Exit Pro — USA Edition
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Complete digital resource package for business owners
            preparing for a business transition or exit.
          </p>

          <div className="my-6 border-t border-slate-700" />

          <div className="flex justify-between gap-4">
            <span className="text-slate-300">Digital product package</span>
            <span className="font-semibold">$1,997.00</span>
          </div>

          <div className="mt-5 flex justify-between border-t border-slate-700 pt-5 text-lg font-bold">
            <span>Total</span>
            <span>$1,997.00 USD</span>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-5">
          <h2 className="font-semibold text-blue-300">
            PayPal Sandbox Testing
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            This checkout is for testing only. No real payment will be collected.
          </p>
        </section>

        <CheckoutForm />

        <p className="mt-8 text-center text-xs text-slate-500">
          Venture Exit Pro | USA Edition
        </p>
      </div>
    </main>
  )
}
