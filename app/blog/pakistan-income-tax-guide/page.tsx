import Link from "next/link";

export const metadata = {
  title: "Pakistan Income Tax Guide 2026-27: Slabs, Filing and Filer Benefits",
  description:
    "A plain guide to income tax in Pakistan for 2026-27: who pays, the Rs 600,000 tax-free limit, how salary tax is deducted, filer vs non-filer, filing on IRIS, and links to our detailed guides.",
  alternates: {
    canonical: "https://fbrtaxcalculators.com/blog/pakistan-income-tax-guide",
  },
};

const guides = [
  ["Income tax slabs 2026-27", "/blog/income-tax-slabs-2026-27-pakistan", "Full slab table, comparison with 2025-26 and examples"],
  ["How to calculate income tax", "/blog/how-to-calculate-income-tax", "Step by step method with worked examples"],
  ["Tax-free salary limit", "/blog/tax-free-salary-pakistan", "What you pay just above Rs 600,000"],
  ["FBR tax rates at a glance", "/blog/fbr-tax-rates-2026-explained", "Salary slabs and withholding taxes on one page"],
  ["Filer vs non-filer", "/blog/filer-vs-non-filer", "Rate differences on bank profit, property and more"],
  ["How to file a return online", "/blog/how-to-file-tax-return-online", "IRIS filing steps, documents and deadline"],
  ["How to become a filer", "/how-to-become-a-filer", "Get onto the Active Taxpayer List"],
  ["Check ATL status", "/atl-status-check-pakistan", "See whether you are listed as a filer"],
];

const faqs = [
  [
    "Who pays income tax in Pakistan?",
    "Salaried people whose taxable income is above Rs 600,000 a year pay income tax on the amount above that limit, and individuals with business, rental, freelance or other income pay tax under their own rules.",
  ],
  [
    "Do filers and non-filers pay the same salary tax?",
    "Yes. Salary slabs are the same for everyone. Filer status changes withholding taxes on things like bank profit, prize bonds, property and cash withdrawals.",
  ],
  [
    "Does my employer deduct my tax?",
    "Employers usually estimate your annual tax and deduct about one-twelfth of it each month. The final liability is settled for the year when you file your return.",
  ],
  [
    "Do the rates change every year?",
    "They can. Each Finance Act may change slabs and withholding rates, so check the current FBR rate card before you act.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow mt-10 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">
        Pakistan Income Tax Guide 2026-27: Slabs, Filing and Filer Benefits
      </h1>

      <p className="mb-4 text-gray-700">
        This is the starting point for income tax in Pakistan. It explains who pays
        tax, how salary tax is worked out and deducted, why filer status matters
        and how to file a return, and it points you to the detailed guide for each
        topic. The figures are for the Finance Act 2026, which applies from 1 July
        2026.
      </p>

      <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
        <p className="text-gray-700">
          In a hurry? Use our{" "}
          <Link href="/" className="text-green-700 font-semibold hover:underline">
            Income Tax Calculator
          </Link>{" "}
          to get your monthly and yearly tax in seconds.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">How Salary Tax Works</h2>
      <p className="mb-4 text-gray-700">
        The first Rs 600,000 of taxable salary in a year (Rs 50,000 a month) is
        tax-free. Above that, tax is charged in slabs, starting at 1% and rising in
        steps to 35% for income above Rs 7 million. The system is marginal, so each
        rate applies only to the part of your income inside that slab. Our{" "}
        <Link href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-700 font-semibold hover:underline">
          slabs guide
        </Link>{" "}
        has the full table.
      </p>

      <p className="mb-4 text-gray-700">
        For example, a monthly salary of Rs 250,000 is Rs 3,000,000 a year, which
        gives tax of Rs 276,000 a year, or Rs 23,000 a month. The working is in{" "}
        <Link href="/blog/how-to-calculate-income-tax" className="text-green-700 font-semibold hover:underline">
          how to calculate income tax
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Monthly Deduction vs Yearly Tax</h2>
      <p className="mb-4 text-gray-700">
        Your tax is a yearly figure. Employers usually estimate it and deduct about
        one-twelfth every month, and the final amount is settled for the year. If
        your income, allowances or other earnings change, the final figure can
        differ from what was deducted.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Filer Status and the ATL</h2>
      <p className="mb-4 text-gray-700">
        A filer is a person on the FBR Active Taxpayer List (ATL). Salary slabs are
        the same for filers and non-filers, but many withholding taxes are much
        higher for non-filers. For example, a non-filer pays 40% on bank profit
        against 20% for a filer, and 30% on prize bond winnings against 15%. Non-filers
        also pay 0.8% on cash withdrawals above Rs 50,000 in a day. See{" "}
        <Link href="/blog/filer-vs-non-filer" className="text-green-700 font-semibold hover:underline">
          filer vs non-filer
        </Link>{" "}
        for the full comparison.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Filing Your Return</h2>
      <p className="mb-4 text-gray-700">
        Returns are filed online on the FBR IRIS portal. For Tax Year 2026 the
        deadline was extended to 31 October 2026, so check the current FBR
        notice. A return for Tax Year 2026 covers income from July 2025 to June
        2026, so it uses the 2025-26 slabs. Follow our{" "}
        <Link href="/blog/how-to-file-tax-return-online" className="text-green-700 font-semibold hover:underline">
          IRIS filing guide
        </Link>{" "}
        for the steps and documents.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Detailed Guides</h2>

      <ul className="space-y-3 mb-6 text-gray-700">
        {guides.map((g) => (
          <li key={g[1]}>
            <Link href={g[1]} className="text-green-700 font-semibold hover:underline">
              {g[0]}
            </Link>
            <span className="block text-sm">{g[2]}</span>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Calculators</h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>
          <Link href="/salary-after-tax-calculator" className="text-green-700 font-semibold hover:underline">
            Salary After Tax Calculator
          </Link>
        </li>
        <li>
          <Link href="/monthly-tax-calculator-pakistan" className="text-green-700 font-semibold hover:underline">
            Monthly Tax Calculator
          </Link>
        </li>
        <li>
          <Link href="/tax-slab-comparison-pakistan" className="text-green-700 font-semibold hover:underline">
            Tax Slab Comparison
          </Link>
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Frequently Asked Questions</h2>
      <div className="space-y-4 text-gray-700">
        {faqs.map((faq) => (
          <div key={faq[0]}>
            <h3 className="font-semibold mb-1">{faq[0]}</h3>
            <p>{faq[1]}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t pt-6 text-gray-700">
        <p className="mb-3">
          For a deeper explanation of how the system works, read{" "}
          <Link href="/blog/how-to-calculate-income-tax" className="text-green-700 font-semibold hover:underline">
            How Income Tax Works in Pakistan
          </Link>
          .
        </p>
        <p className="text-gray-500 text-sm">
          Last updated December 2026. Rates are as reported for the Finance Act
          2026 and may change. This guide is general information, not tax advice.
          Always confirm the latest rules with the Federal Board of Revenue (FBR)
          before making financial decisions.
        </p>
      </div>
    </div>
  );
}
