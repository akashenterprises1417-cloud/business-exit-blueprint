
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <article className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-slate-400 hover:text-white">
          &larr; Back to Home
        </Link>

        <h1 className="mt-10 text-4xl font-bold">
          Privacy Policy
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Venture Exit Pro | Last updated: December 26, 2026
        </p>

        <div className="mt-8 space-y-8 leading-7 text-slate-300">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy explains how Akash Enterprises
              (&quot;we&quot;, &quot;our&quot; or &quot;us&quot;), operating the Venture Exit Pro
              website, handles information when visitors use our website.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              2. Information We Collect
            </h2>
            <p>
              The current website is an informational product preview.
              It does not currently accept orders, process payments,
              create customer accounts or provide verified customer
              downloads.
            </p>
            <p className="mt-3">
              Our hosting and storage providers may process technical
              information needed to operate and secure the website.
              We will update this policy before introducing forms,
              accounts, payments, analytics or other data collection
              features.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              3. How Information Is Used
            </h2>
            <p>
              Information processed to operate the website may be used
              for website functionality, security, troubleshooting and
              preventing misuse.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              4. Hosting and Storage Providers
            </h2>
            <p>
              The website uses Vercel for hosting and Supabase for
              private product-file storage. These providers process
              information as needed to provide their services, subject
              to their applicable terms and privacy policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              5. Cookies and Tracking
            </h2>
            <p>
              We do not currently advertise or sell visitor information.
              Any cookies or similar technologies used by the website
              or its service providers should be reviewed and disclosed
              before additional tracking technologies are introduced.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              6. Data Security
            </h2>
            <p>
              We use reasonable technical and organizational measures
              intended to protect information. No internet transmission
              or storage system can be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              7. Data Retention
            </h2>
            <p>
              Information is retained only for as long as necessary
              for the purpose for which it was collected, subject to
              applicable legal requirements and provider practices.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              8. Your Privacy Rights
            </h2>
            <p>
              Depending on your location and applicable law, you may
              have rights to request access to, correction of or
              deletion of personal information. Contact us to make
              a privacy-related request.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              9. Policy Updates
            </h2>
            <p>
              We may update this policy when website features,
              information practices or applicable requirements change.
              The updated version will be published on this page.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-white">
              10. Contact
            </h2>
            <p>
              Privacy questions or requests can be sent to:
            </p>
            <p className="mt-2">
              Business: Akash Enterprises
              <br />
              Privacy Contact Email: support@ventureexitpro.com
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
