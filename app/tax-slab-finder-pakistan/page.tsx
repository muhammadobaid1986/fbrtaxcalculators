import TaxSlabFinder from "./TaxSlabFinder";

export const metadata = {
  title: "Tax Slab Finder Pakistan 2026-27: Find Your Income Tax Slab by Salary",
  description:
    "Find your income tax slab in Pakistan for 2026-27 from your monthly salary, with the full slab table, the fixed tax in each slab, worked examples and FAQs.",
};

const slabs = [
  ["Up to Rs 600,000", "0%", "Rs 0"],
  ["Rs 600,001 to Rs 1,200,000", "1%", "Rs 0"],
  ["Rs 1,200,001 to Rs 2,200,000", "11%", "Rs 6,000"],
  ["Rs 2,200,001 to Rs 3,200,000", "20%", "Rs 116,000"],
  ["Rs 3,200,001 to Rs 4,100,000", "25%", "Rs 316,000"],
  ["Rs 4,100,001 to Rs 5,600,000", "29%", "Rs 541,000"],
  ["Rs 5,600,001 to Rs 7,000,000", "32%", "Rs 976,000"],
  ["Above Rs 7,000,000", "35%", "Rs 1,424,000"],
];

const examples = [
  ["Rs 100,000", "Rs 1,200,000", "1% slab (Rs 600,001 to Rs 1,200,000)", "Rs 6,000", "0.50%"],
  ["Rs 250,000", "Rs 3,000,000", "20% slab (Rs 2,200,001 to Rs 3,200,000)", "Rs 276,000", "9.20%"],
  ["Rs 400,000", "Rs 4,800,000", "29% slab (Rs 4,100,001 to Rs 5,600,000)", "Rs 744,000", "15.50%"],
];

const faqs = [
  [
    "What is a tax slab?",
    "A slab is a band of annual income with its own tax rate. Pakistan uses marginal slabs, so only the part of your income inside a band is taxed at that band’s rate.",
  ],
  [
    "What does fixed tax mean?",
    "The fixed tax is the tax already due on all the lower slabs. You add it to the slab’s percentage of the income above the slab’s starting point to get your yearly tax.",
  ],
  [
    "Why is my effective tax rate lower than my slab rate?",
    "Your slab rate applies only to the income inside that slab. The lower slabs, including the tax-free Rs 600,000, bring the average rate on your whole income below the slab rate.",
  ],
  [
    "Which tax year should I choose?",
    "Choose 2026-27 for the year that began on 1 July 2026. Choose 2025-26 to see what the same salary paid in the year before, which is also the year the return filed in 2026 covers.",
  ],
  [
    "Does the finder include allowances and deductions?",
    "No. It uses the monthly salary you enter and ignores allowances, rebates and other deductions, so your payslip may differ. Slabs are the same for filers and non-filers.",
  ],
];

export default function Page() {
  return (
    <>
      <TaxSlabFinder />

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
        <h2 className="text-2xl font-semibold mb-4">
          Income Tax Slabs 2026-27 for Salaried Individuals
        </h2>

        <p className="mb-4 text-gray-700">
          The first Rs 600,000 of annual taxable income is tax-free. Above that,
          each slab has a rate and a fixed tax, which is the tax on all the lower
          slabs added together.
        </p>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Annual taxable income</th>
                <th className="p-3 border-b">Rate</th>
                <th className="p-3 border-b">Fixed tax</th>
              </tr>
            </thead>
            <tbody>
              {slabs.map((row) => (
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
          Rates are as reported for the Finance Act 2026 and can change in any
          budget, so compare them with the current FBR rate card.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          How the Slab Finder Works
        </h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-700">
          <li>Enter your monthly salary and the tax year.</li>
          <li>The finder multiplies it by 12 to get your annual income.</li>
          <li>It matches that income to a slab and shows the rate and fixed tax.</li>
          <li>
            Yearly tax is the fixed tax plus the slab rate on the income above the
            slab’s starting point. The monthly tax is the yearly tax divided by 12.
          </li>
        </ol>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Examples for 2026-27
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Monthly salary</th>
                <th className="p-3 border-b">Annual salary</th>
                <th className="p-3 border-b">Your slab</th>
                <th className="p-3 border-b">Tax per year</th>
                <th className="p-3 border-b">Effective rate</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((row) => (
                <tr key={row[0]} className="border-b">
                  <td className="p-3">{row[0]}</td>
                  <td className="p-3">{row[1]}</td>
                  <td className="p-3">{row[2]}</td>
                  <td className="p-3">{row[3]}</td>
                  <td className="p-3">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-4 text-gray-700">
          For the working behind these figures, see{" "}
          <a href="/blog/how-to-calculate-income-tax" className="text-green-600 font-semibold hover:underline">
            how to calculate income tax
          </a>{" "}
          and the full{" "}
          <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-600 font-semibold hover:underline">
            2026-27 slabs guide
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Related Tools
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
          <li>
            <a href="/tax-slab-comparison-pakistan" className="text-green-600 font-semibold hover:underline">
              Tax Slab Comparison
            </a>{" "}
            to compare years side by side
          </li>
          <li>
            <a href="/blog/tax-free-salary-pakistan" className="text-green-600 font-semibold hover:underline">
              Tax-free salary limit
            </a>
          </li>
          <li>
            <a href="/blog/filer-vs-non-filer" className="text-green-600 font-semibold hover:underline">
              Filer vs non-filer
            </a>{" "}
            for taxes where filer status matters
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4 text-gray-700">
          {faqs.map((faq) => (
            <div key={faq[0]}>
              <h3 className="text-lg font-semibold mb-1">{faq[0]}</h3>
              <p>{faq[1]}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-sm mt-8">
          Last updated December 2026. Rates are as reported for the Finance Act
          2026 and may change. This tool and page are general information, not tax
          advice. Always confirm the latest rules with the Federal Board of Revenue
          (FBR) before making financial decisions.
        </p>
      </div>
    </>
  );
}
