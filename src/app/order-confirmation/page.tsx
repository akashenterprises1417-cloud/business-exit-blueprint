
import Link from "next/link";

export default function OrderConfirmationPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 text-4xl">
          ✓
        </div>

        <h1 className="mt-8 text-4xl font-bold">
          Order Status
        </h1>

        <p className="mt-4 text-slate-400">
          Your order has not been confirmed yet.
        </p>

        <section className="mt-8 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-7 text-left">
          <h2 className="text-lg font-semibold text-amber-300">
            Payment verification pending
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-300">
            This is a preview page. No payment has been processed
            and no order has been confirmed. An authorized adult
            must configure and verify the payment system before
            real orders can be accepted.
          </p>
        </section>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-white px-7 py-3 font-semibold text-slate-950 hover:bg-slate-200"
        >
          Return to Homepage
        </Link>
      </div>
    </main>
  );
}
