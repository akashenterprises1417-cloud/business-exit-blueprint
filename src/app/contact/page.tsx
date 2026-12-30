
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm text-slate-400 hover:text-white"
        >
          &larr; Back to Home
        </Link>

        <h1 className="mt-10 text-4xl font-bold">
          Contact &amp; Support
        </h1>

        <p className="mt-4 leading-7 text-slate-400">
          Have a question about Venture Exit Pro?
          Find our support contact information below.
        </p>

        <section className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-8">
          <h2 className="text-xl font-semibold">
            Customer Support
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            For general questions, website information and
            product-preview enquiries, please contact our
            support team.
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <p className="text-sm text-slate-400">
                Business Name
              </p>
              <p className="mt-1 font-medium">
                Akash Enterprises
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Support Email
              </p>
              <a
                href="mailto:support@ventureexitpro.com"
                className="mt-1 inline-block font-medium text-blue-400 hover:underline"
              >
                support@ventureexitpro.com
              </a>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Additional Email
              </p>
              <a
                href="mailto:info@ventureexitpro.com"
                className="mt-1 inline-block font-medium text-blue-400 hover:underline"
              >
                info@ventureexitpro.com
              </a>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Website
              </p>
              <a
                href="https://business-exit-blueprint-git-staging-download-tests-akash-039b.vercel.app"
                className="mt-1 inline-block text-blue-400 hover:underline"
              >
                Venture Exit Pro
              </a>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-lg font-semibold">
            Current Website Status
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            Online checkout, payment processing and customer
            downloads are not currently active. Support contact
            details will be published before purchases are enabled.
          </p>
        </section>

        <p className="mt-10 text-center text-sm text-slate-500">
          Venture Exit Pro&trade; &mdash; USA Owner Edition
        </p>
      </div>
    </main>
  );
}
