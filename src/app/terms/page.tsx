
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <article className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-slate-400 hover:text-white">
          &larr; Back to Home
        </Link>

        <h1 className="mt-10 text-4xl font-bold">
          Terms &amp; Conditions
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Venture Exit Pro | Last updated: December 26, 2026
        </p>

        <div className="mt-8 space-y-8 leading-7 text-slate-300">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              1. About These Terms
            </h2>
            <p>
              These Terms &amp; Conditions apply to your use of the
              Venture Exit Pro website, operated by
              Akash Enterprises (&quot;we&quot;, &quot;our&quot; or &quot;us&quot;).
              By accessing this website, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              2. Website Purpose
            </h2>
            <p>
              Venture Exit Pro provides educational
              information and organizational tools intended to
              help business owners prepare records, document
              operations and understand business transition topics.
            </p>
            <p className="mt-3">
              The current website is a product preview. Online
              checkout, order acceptance, payment processing and
              customer downloads are not currently active.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              3. Educational Use Only
            </h2>
            <p>
              Website content, workbooks and templates are provided
              for general educational and organizational purposes.
              They are not legal, tax, accounting, investment,
              lending, brokerage or business valuation advice.
            </p>
            <p className="mt-3">
              You should consult appropriately qualified
              professionals before making business, financial,
              legal or tax decisions.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              4. No Guaranteed Results
            </h2>
            <p>
              We do not guarantee a business sale, valuation,
              financing, savings, profitability, transaction
              outcome or any other financial result.
              Results depend on individual circumstances and
              factors outside our control.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              5. Intellectual Property
            </h2>
            <p>
              Website text, branding, original guides, workbook
              layouts and templates are owned by or licensed to
              Akash Enterprises, subject to applicable rights.
            </p>
            <p className="mt-3">
              You may not reproduce, resell, redistribute,
              publicly share or commercially exploit website
              materials without prior written permission,
              except where applicable law allows.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              6. Acceptable Use
            </h2>
            <p>
              You agree not to misuse the website, interfere
              with its operation, attempt unauthorized access,
              upload malicious content or violate applicable laws.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              7. Third-Party Services
            </h2>
            <p>
              The website may rely on third-party hosting,
              storage and technology providers. Their services
              are governed by their own applicable terms and
              privacy policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              8. Website Availability
            </h2>
            <p>
              We may update, suspend or discontinue website
              features. We do not guarantee uninterrupted
              availability or error-free operation.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              9. Limitation of Liability
            </h2>
            <p>
              To the extent permitted by applicable law,
              Akash Enterprises is not responsible for
              indirect or consequential losses arising from
              website use or reliance on general educational
              content.
            </p>
            <p className="mt-3">
              Nothing in these terms excludes liability that
              cannot legally be excluded or limited.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              10. Changes to These Terms
            </h2>
            <p>
              We may update these terms when website features
              or business practices change. The latest version
              will be published on this page with an updated date.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              11. Contact Information
            </h2>
            <p>
              Business: Akash Enterprises
              <br />
              Support Email: support@ventureexitpro.com
              <br />
              Additional Email: info@ventureexitpro.com
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-sm text-slate-500">
          Venture Exit Pro&trade; &mdash; USA Owner Edition
        </div>
      </article>
    </main>
  );
}
