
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
          Review your Business Exit Blueprint package.
        </p>

        <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-7">
          <h2 className="text-xl font-semibold">
            Business Exit Blueprint — USA Edition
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

        <section className="mt-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6">
          <h2 className="font-semibold text-amber-300">
            Payment setup pending
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Secure payment processing has not been activated.
            An authorized adult must complete and verify the
            payment-provider setup before real orders can be accepted.
          </p>
        </section>

        <button
          type="button"
          disabled
          className="mt-7 w-full cursor-not-allowed rounded-xl bg-slate-700 px-6 py-4 font-semibold text-slate-400"
        >
          Checkout temporarily unavailable
        </button>

        <p className="mt-5 text-center text-xs text-slate-500">
          Business Exit Blueprint | USA Edition
        </p>
      </div>
    </main>
  );
}
