import type { ReactNode } from "react";

const nav = [
  ["Product", "#product"],
  ["What's Included", "#included"],
  ["FAQ", "#faq"],
] as const;

const challenges = [
  ["Records are scattered", "Statements, contracts and schedules live in different places."],
  ["The owner holds the knowledge", "Daily decisions and processes are not written down."],
  ["Preparation starts late", "Gaps surface when a buyer or successor is already asking."],
];

const steps = [
  ["Assess", "Note where your records and processes stand today."],
  ["Organize", "Collect figures and documents in one structure."],
  ["Plan", "Turn open gaps into actions to review with your advisors."],
];

const chapters = [
  "Defining your exit goals", "Exit paths and timing", "Readiness self-assessment",
  "Organizing financial records", "Understanding cash flow", "Reducing owner dependence",
  "Documenting operations", "People and key roles", "Customers and revenue concentration",
  "Contracts and compliance records", "Working with professional advisors", "Your transition action plan",
];

const sheets = [
  "Readiness Scorecard", "Revenue Summary", "Expense Review", "Cash Flow",
  "Balance Sheet Snapshot", "Owner Adjustments", "Customer Concentration",
  "Debt & Obligations", "Document Checklist", "Action Plan",
];

const templates = [
  "Exit goals statement", "Business overview", "Organization chart and roles",
  "Standard operating procedure", "Key employee profile", "Customer summary",
  "Vendor register", "Contract index", "Asset inventory", "Document request list",
  "Advisor meeting agenda", "Risk log", "Transition plan", "Communication plan",
  "90-day action plan",
];

const audience = [
  "Owners of established US small businesses",
  "Owners considering a sale, succession or handover in the coming years",
  "Teams that want clearer records and documented operations",
];

const faqs = [
  ["What is included?", "A PDF master guide, an Excel workbook and 15 editable Word templates."],
  ["Can I buy it today?", "Not yet. Online checkout and downloads are not open."],
  ["Does it replace my accountant or attorney?", "No. It helps you organize information for conversations with qualified professionals."],
  ["Will it raise my sale price or guarantee a sale?", "No. No sale, valuation or financial result is promised."],
  ["What software will I need?", "A PDF reader and software that opens Excel and Word files."],
];

const guidePreview = [
  "Understanding Your Exit Goals",
  "Business Exit Readiness",
  "Financial Records Preparation",
  "Reducing Owner Dependency",
];

const scoreRows = [
  ["Financial Performance", "3 years of statements", "80"],
  ["Cash Flow Tracking", "Monthly log started", "70"],
  ["Owner Dependency", "Key tasks undocumented", "55"],
];

const wordFields = [
  ["Company Information", "Example Services LLC, Ohio"],
  ["Ownership Structure", "Owner A 70%, Owner B 30%"],
  ["Key Business Assets", "Vehicles, equipment, customer contracts"],
];

const button = "inline-block rounded-sm px-6 py-3 font-semibold transition-colors";

type SectionProps = {
  id?: string;
  title: string;
  intro?: string;
  tone?: string;
  children: ReactNode;
};

function Section({ id, title, intro, tone = "bg-white", children }: SectionProps) {
  return (
    <section id={id} className={`${tone} px-5 py-20 sm:py-24`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl leading-7 opacity-80">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Brand() {
  return (
    <a href="#top" className="font-serif text-lg text-white">
      Business Exit <span className="text-gold">Blueprint™</span>
    </a>
  );
}

function Preview({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="mx-auto flex w-full min-w-0 max-w-md flex-col">
      <div className="min-h-[330px] flex-1 overflow-hidden bg-white text-xs leading-5 text-ink shadow-lg">
        {children}
      </div>
      <figcaption className="mt-3 text-sm">{label} (sample preview)</figcaption>
    </figure>
  );
}

function Checks({ items }: { items: [string, boolean][] }) {
  return (
    <ul className="mt-2 space-y-1">
      {items.map(([item, done]) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-gold">{done ? "☑" : "☐"}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PdfPreview() {
  return (
    <Preview label="PDF Master Guide">
      <div className="h-full border-t-8 border-gold p-5">
        <p className="border-b border-gold pb-3 font-serif text-xl text-navy">Business Exit Blueprint™</p>
        <p className="mt-3 font-semibold text-navy">Your preparation roadmap</p>
        <ol className="mt-2 space-y-2">
          {guidePreview.map((title, index) => (
            <li key={title}>
              <span className="font-semibold text-gold">Chapter 0{index + 1}</span>
              <span className="block font-serif text-sm text-navy">{title}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 bg-mist p-3">
          <p className="font-semibold text-navy">Starter checklist</p>
          <Checks items={[
            ["Write down your preferred exit timeline", true],
            ["Gather three years of financial statements", false],
            ["List tasks only the owner performs", false],
          ]} />
        </div>
      </div>
    </Preview>
  );
}

function ExcelPreview() {
  return (
    <Preview label="Excel Readiness Workbook">
      <p className="bg-emerald-800 px-3 py-2 font-semibold text-white">READINESS WORKBOOK</p>
      <p className="px-3 py-3 font-serif text-base text-navy">Business Readiness Scorecard</p>
      <table className="w-full border-collapse text-left">
        <thead className="bg-navy text-white">
          <tr>
            {["Area", "Sample note", "Score"].map((heading) => (
              <th key={heading} scope="col" className="border border-ink/20 p-2">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scoreRows.map(([area, note, score]) => (
            <tr key={area}>
              <th scope="row" className="border border-ink/20 p-2 font-semibold">{area}</th>
              <td className="border border-ink/20 p-2">{note}</td>
              <td className="border border-ink/20 p-2 text-right">{score}</td>
            </tr>
          ))}
          <tr className="bg-gold/20 font-semibold text-navy">
            <th scope="row" colSpan={2} className="border border-ink/20 p-2">Illustrative readiness score</th>
            <td className="border border-ink/20 p-2 text-right">68</td>
          </tr>
        </tbody>
      </table>
      <p className="p-3 text-ink/70">Example scores out of 100. Not a valuation or forecast.</p>
      <div className="m-3 grid grid-cols-2 gap-2">
        {["Cash Flow Tracker", "Action Plan", "Revenue Summary", "Document Checklist"].map((item) => (
          <div key={item} className="border border-emerald-700/30 bg-emerald-50 p-2 text-emerald-900">{item}</div>
        ))}
      </div>
    </Preview>
  );
}

function WordPreview() {
  return (
    <Preview label="Word Editable Templates">
      <p className="bg-blue-800 px-3 py-2 font-semibold text-white">EDITABLE PLANNING TEMPLATE</p>
      <div className="p-5">
        <p className="text-center font-serif text-base text-navy underline decoration-gold underline-offset-8">Business Exit Planning Worksheet</p>
        {wordFields.map(([label, value]) => (
          <div key={label} className="mt-4">
            <p className="font-semibold text-navy">{label}</p>
            <p className="border-b border-dashed border-blue-700 py-1 italic">{value}</p>
          </div>
        ))}
        <p className="mt-5 font-semibold text-navy">Buyer Preparation Checklist</p>
        <Checks items={[
          ["Organization chart updated", true],
          ["Major contracts indexed", false],
          ["Advisor meeting scheduled", false],
        ]} />
      </div>
    </Preview>
  );
}

export default function Home() {
  return (
    <div id="top">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-navy text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Brand />
          <nav aria-label="Main" className="flex flex-wrap items-center gap-5 md:gap-8">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="py-1 hover:text-gold">{label}</a>
            ))}
            <a href="#pricing" className="hidden rounded-sm bg-gold px-4 py-2 font-semibold text-navy sm:inline-block">
              View pricing
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-navy px-5 py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <h1 className="text-4xl leading-tight sm:text-6xl">
                Prepare Your Business for Its Next Chapter.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
                An educational toolkit for US small business owners to work on exit
                readiness, organize financial information and document operations.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#product" className={`${button} bg-gold text-navy hover:bg-white`}>
                  Explore the Blueprint
                </a>
                <a href="#included" className={`${button} border border-gold hover:bg-white/10`}>
                  See What&apos;s Included
                </a>
              </div>
            </div>
            <div className="border-l-2 border-gold bg-white p-7 text-ink shadow-2xl">
              <p className="mb-3 font-serif text-xl">Inside the guide (preview)</p>
              <ol>
                {chapters.slice(0, 6).map((chapter, i) => (
                  <li key={chapter} className="flex justify-between gap-4 border-t border-ink/10 py-3">
                    <span>{chapter}</span>
                    <span className="text-ink/60">{i + 1}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Section id="product" title="The toolkit at a glance" intro="Sample previews with fictional content, not actual product files or downloads." tone="bg-mist">
          <div className="grid gap-8 sm:grid-cols-3">
            <PdfPreview />
            <ExcelPreview />
            <WordPreview />
          </div>
        </Section>

        <Section title="Exit preparation is hard to do in a hurry">
          <div className="grid gap-8 md:grid-cols-3">
            {challenges.map(([title, text]) => (
              <div key={title} className="border-t border-gold pt-5">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 leading-7">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="How the Blueprint helps" intro="It gives your preparation three clear stages." tone="bg-navy text-white">
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <h3 className="text-2xl text-gold">{i + 1}. {title}</h3>
                <p className="mt-2 leading-7">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="included" title="12-chapter master guide">
          <ol className="list-inside list-decimal gap-x-12 md:columns-2">
            {chapters.map((chapter) => (
              <li key={chapter} className="break-inside-avoid border-b border-ink/10 py-3">{chapter}</li>
            ))}
          </ol>
        </Section>

        <Section title="10 Excel workbook sheets" tone="bg-mist">
          <ul className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
            {sheets.map((sheet) => (
              <li key={sheet} className="bg-white p-4 text-sm">{sheet}</li>
            ))}
          </ul>
        </Section>

        <Section title="15 editable Word templates">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <li key={template} className="border-l-2 border-gold bg-mist p-4">{template}</li>
            ))}
          </ul>
        </Section>

        <Section title="Who it is for" tone="bg-mist">
          <ul className="grid gap-4 md:grid-cols-3">
            {audience.map((item) => (
              <li key={item} className="bg-white p-6 leading-7">{item}</li>
            ))}
          </ul>
        </Section>

        <Section id="pricing" title="Pricing" tone="bg-navy text-white">
          <div className="max-w-lg border border-gold p-8">
            <p className="font-serif text-5xl">$1,997 <span className="text-xl">USD</span></p>
            <p className="my-6 leading-7">
              PDF master guide, Excel workbook and 15 editable Word templates.
              Online checkout is not open yet.
            </p>
            <a href="#faq" className={`${button} bg-gold text-navy hover:bg-white`}>Read the FAQ</a>
          </div>
        </Section>

        <Section id="faq" title="Frequently asked questions">
          <div className="max-w-3xl">
            {faqs.map(([question, answer]) => (
              <details key={question} className="border-b border-ink/15 py-5">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 leading-7">{answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <aside id="disclaimer" aria-label="Educational disclaimer" className="bg-mist px-5 py-10">
          <p className="mx-auto max-w-6xl text-sm leading-7">
            Educational disclaimer: Business Exit Blueprint™ provides general educational
            material only. It is not legal, accounting, tax, financial or valuation advice,
            and it does not guarantee a sale, a valuation increase or any financial outcome.
            Consult qualified professionals about your circumstances.
          </p>
        </aside>
      </main>

      <footer className="bg-navy px-5 py-12 text-sm text-white/80">
        <div className="mx-auto max-w-6xl space-y-5">
          <Brand />
          <p>Prepare Your Business Today. Build a More Valuable Business Tomorrow.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="hover:text-gold">{label}</a>
            ))}
            <a href="#disclaimer" className="hover:text-gold">Disclaimer</a>
          </nav>
          <p>© 2026 Business Exit Blueprint™</p>
        </div>
      </footer>
    </div>
  );
}