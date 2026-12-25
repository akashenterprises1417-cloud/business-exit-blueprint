
import Link from "next/link";

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm text-slate-400 hover:text-white"
        >
          ← Back to Home
        </Link>

        <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-8">
          <div className="text-4xl">📦</div>

          <h1 className="mt-5 text-3xl font-bold">
            Your Digital Package
          </h1>

          <p className="mt-3 text-slate-400">
            Business Exit Blueprint — USA Edition
          </p>

          <div className="mt-7 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5">
            <h2 className="font-semibold text-amber-300">
              Secure download not activated
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              This is a preview page. No order or payment has been
              verified, so the product file is not available here.
              Secure downloads will require an authorized adult
              to configure and verify the payment and access system.
            </p>
          </div>

          <button
            type="button"
            disabled
            className="mt-7 w-full cursor-not-allowed rounded-xl bg-slate-700 px-6 py-4 font-semibold text-slate-400"
          >
            Download Not Available Yet
          </button>
        </div>
      </div>
    </main>
  );
}
