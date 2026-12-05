import Link from "next/link";

export const metadata = {
  title: "Pakistan Budget 2026-27: Income Tax Slabs and Key Changes for Salaried People",
  description:
    "Pakistan Budget 2026-27 income tax changes: the new salaried slabs, what changed from 2025-26, the abolished surcharge, property and foreign card tax cuts, super tax and examples of the monthly saving.",
};

const slabs = [
  ["Up to Rs 600,000", "0%"],
  ["Rs 600,001 to Rs 1,200,000", "1%"],
  ["Rs 1,200,001 to Rs 2,200,000", "11%"],
  ["Rs 2,200,001 to Rs 3,200,000", "20%"],
  ["Rs 3,200,001 to Rs 4,100,000", "25%"],
  ["Rs 4,100,001 to Rs 5,600,000", "29%"],
  ["Rs 5,600,001 to Rs 7,000,000", "32%"],
  ["Above Rs 7,000,000", "35%"],
];

const changes = [
  ["Up to Rs 2.2 million", "0%, 1%, 11%", "No change"],
  ["Rs 2.2M to Rs 3.2M", "23%", "20%"],
  ["Rs 3.2M to Rs 4.1M", "30%", "25%"],
  ["Rs 4.1M to Rs 5.6M", "35%", "29%"],
  ["Rs 5.6M to Rs 7M", "35%", "32%"],
  ["Above Rs 7M", "35%", "35%, now only above Rs 7M"],
];

const impact = [
  ["Rs 100,000", "Rs 500", "Rs 500", "No change"],
  ["Rs 150,000", "Rs 6,000", "Rs 6,000", "No change"],
  ["Rs 250,000", "Rs 25,000", "Rs 23,000", "Rs 2,000 less"],
  ["Rs 300,000", "about Rs 38,833", "about Rs 34,667", "about Rs 4,167 less"],
  ["Rs 400,000", "Rs 71,750", "Rs 62,000", "Rs 9,750 less"],
];

const faqs = [
  [
    "Did income tax increase in Budget 2026-27?",
    "For salaried individuals, no. Slabs up to Rs 2.2 million are unchanged, and the rates between Rs 2.2 million and Rs 7 million were reduced. The surcharge on high-income salaried people was abolished.",
  ],
  [
    "When do the new slabs apply?",
    "The Finance Act 2026 applies from 1 July 2026, which is Tax Year 2027. Salary tax deducted from July 2026 follows the new slabs.",
  ],
  [
    "Did the tax-free limit change?",
    "No. The first Rs 600,000 of annual taxable salary, which is Rs 50,000 a month, is still tax-free.",
  ],
  [
    "Which slabs apply to the return I file in 2026?",
    "A return for Tax Year 2026 covers income from July 2025 to June 2026, so the 2025-26 slabs apply to it. The 2026-27 slabs apply to the return you file for Tax Year 2027.",
  ],
  [
    "Do these slabs apply to freelancers and business owners?",
    "No. These are the salaried slabs. Business individuals and other non-salaried taxpayers have their own, higher slabs, and many freelancers pay export or withholding rates instead.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">
        Pakistan Budget 2026-27: Income Tax Slabs and Key Changes
      </h1>

      <p className="mb-4 text-gray-700">
        The Finance Act 2026, which became law after presidential assent on 25
        June 2026, applies from 1 July 2026. For salaried people the main change
        is lower tax between Rs 2.2 million and Rs 7 million a year, a new top
        slab above Rs 7 million, and the end of the surcharge on high earners.
        This page sets out what changed and what it means for your pay.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Salaried Income Tax Slabs 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Annual taxable income</th>
              <th className="p-3 border-b">Rate on that slab</th>
            </tr>
          </thead>
          <tbody>
            {slabs.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700 text-sm">
        Each rate applies only to the part of your income inside that slab. For the
        fixed amount in each slab and worked examples, see our{" "}
        <Link href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-700 font-semibold hover:underline">
          2026-27 slabs guide
        </Link>
        . Rates are as reported for the Finance Act 2026 and can change in any
        budget, so compare them with the current FBR rate card.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What Changed From 2025-26
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Income band</th>
              <th className="p-3 border-b">2025-26 rate</th>
              <th className="p-3 border-b">2026-27 rate</th>
            </tr>
          </thead>
          <tbody>
            {changes.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700 text-sm">
        The bands are approximate because 2025-26 had six slabs and 2026-27 has
        eight. The surcharge on high-income salaried people, which was 9% of the
        tax, is also gone.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What It Means for Your Monthly Tax
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Monthly salary</th>
              <th className="p-3 border-b">Tax per month, 2025-26</th>
              <th className="p-3 border-b">Tax per month, 2026-27</th>
              <th className="p-3 border-b">Change</th>
            </tr>
          </thead>
          <tbody>
            {impact.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
                <td className="p-3">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700 text-sm">
        Figures use taxable salary only and ignore allowances, rebates and employer
        adjustments. Check your own salary with the{" "}
        <Link href="/salary-after-tax-calculator" className="text-green-700 font-semibold hover:underline">
          Salary After Tax Calculator
        </Link>{" "}
        or the{" "}
        <Link href="/" className="text-green-700 font-semibold hover:underline">
          Income Tax Calculator
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Other Income Tax Changes in the Budget
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>
          <strong>Property:</strong> advance tax for filers is a flat 1.25% for
          buyers (Section 236K) and 2.75% for sellers (Section 236C), and the tax
          on deemed income from property (Section 7E) was abolished. See our{" "}
          <Link href="/property-advance-tax-calculator-pakistan" className="text-green-700 font-semibold hover:underline">
            property advance tax calculator
          </Link>
          .
        </li>
        <li>
          <strong>Foreign card payments:</strong> advance tax on payments made
          abroad through debit, credit and prepaid cards fell from 5% to 0.5%.
        </li>
        <li>
          <strong>Super tax:</strong> abolished for persons with income up to Rs
          500 million (banks, oil and gas exploration companies and fertiliser
          sellers are excluded), and the top rate was cut from 10% to 8%.
        </li>
        <li>
          <strong>Social media income:</strong> withholding tax on receipts from
          social media platforms is reported at 5% for filers and 10% for
          non-filers.
        </li>
        <li>
          <strong>IT exports:</strong> the 0.25% rate for PSEB-registered IT
          exporters is reported to be extended to 2029. See the{" "}
          <Link href="/freelancer-it-tax-calculator-pakistan" className="text-green-700 font-semibold hover:underline">
            freelancer tax calculator
          </Link>
          .
        </li>
      </ul>

      <p className="mb-4 text-gray-700">
        Non-filers pay much higher withholding rates on many of these. Compare them
        in our{" "}
        <Link href="/blog/filer-vs-non-filer" className="text-green-700 font-semibold hover:underline">
          filer vs non-filer guide
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Salient Features and the Budget Speech
      </h2>

      <p className="mb-4 text-gray-700">
        The budget also changed customs, sales tax and federal excise rules. Our
        detailed summary covers each one.
      </p>

      <div className="text-center mb-8">
        <Link
          href="/salient-features-budget-2026-27"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full transition text-lg shadow-md"
        >
          📖 Read the Detailed Salient Features
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4 text-gray-700">
        {faqs.map((faq) => (
          <div key={faq[0]}>
            <h3 className="font-semibold mb-1">{faq[0]}</h3>
            <p>{faq[1]}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">
        📜 Official Budget Speech 2026-27 (Full PDF)
      </h2>

      <p className="mb-6">
        Download the complete Federal Budget Speech 2026-27 as presented in the
        National Assembly.
      </p>

      <div className="text-center mb-8">
        <a
          href="/budget-speech-2026-27.pdf"
          download
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-full transition text-lg shadow-md"
        >
          ⬇ DOWNLOAD FULL BUDGET SPEECH PDF
        </a>
      </div>

      <p className="text-gray-500 text-sm mt-8">
        Last updated December 2026. Rates are as reported for the Finance Act 2026
        and may change. This page is general information, not tax advice. Always
        confirm the latest rules with the Federal Board of Revenue (FBR) before
        making financial decisions.
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Pakistan Budget 2026-27: Income Tax Slabs and Key Changes",
            description:
              "Income tax changes in Pakistan Budget 2026-27: salaried slabs, what changed from 2025-26, and other income tax measures.",
            author: {
              "@type": "Organization",
              name: "FBR Tax Calculators",
            },
            publisher: {
              "@type": "Organization",
              name: "FBR Tax Calculators",
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://fbrtaxcalculators.com/latest-budget-2026-27-tax-slabs",
            },
          }),
        }}
      />
    </div>
  );
}
