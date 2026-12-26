
import Link from "next/link";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <article className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-slate-400 hover:text-white">
          ← Back to Home
        </Link>

        <h1 className="mt-10 text-4xl font-bold">
          Refund Policy
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Business Exit Blueprint | Last updated: December 26, 2026
        </p>

        <div className="mt-8 space-y-8 leading-7 text-slate-300">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              1. Current Website Status
            </h2>
            <p>
              Business Exit Blueprint is currently operating as
              an informational product-preview website.
              Online checkout, order acceptance and payment
              processing are not currently active.
            </p>
            <p className="mt-3">
              No purchase can currently be completed through
              this website.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              2. Future Digital Product Purchases
            </h2>
            <p>
              Before online purchases become available, we will
              publish the applicable purchase, cancellation
              and refund terms.
            </p>
            <p className="mt-3">
              Those terms will explain eligibility, request
              procedures, applicable timelines and any
              legally required consumer protections.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              3. Refund Requests
            </h2>
            <p>
              When purchases are enabled, refund requests
              will be handled according to the purchase terms
              displayed at checkout and applicable law.
            </p>
            <p className="mt-3">
              Digital-product delivery, access problems,
              duplicate charges and other order issues will
              be addressed through the published support process.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              4. Consumer Rights
            </h2>
            <p>
              Nothing in this policy is intended to remove
              or limit any consumer rights that cannot legally
              be excluded under applicable law.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              5. Contact and Support
            </h2>
            <p>
              For questions about this policy, contact:
            </p>
            <p className="mt-3">
              Business: [Business Legal Name]
              <br />
              Email: [Support Email]
              <br />
              Address: [Business Mailing Address]
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-sm text-slate-500">
          Business Exit Blueprint™ — USA Owner Edition
        </div>
      </article>
    </main>
  );
}
