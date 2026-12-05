import TaxComparison from "./TaxComparison";

export const metadata = {
  title: "Pakistan Income Tax Slab Comparison 2021-22 to 2026-27 | Salaried Rates by Year",
  description:
    "Compare Pakistan's salaried income tax slabs year by year from 2021-22 to 2026-27: rates, fixed tax, how the top slab moved, and what the same salary paid in each year.",
};

const overview = [
  ["2026-27", "Rs 600,000", "1%", "8", "Rs 7,000,000"],
  ["2025-26", "Rs 600,000", "1%", "6", "Rs 4,100,000"],
  ["2024-25", "Rs 600,000", "5%", "6", "Rs 4,100,000"],
  ["2023-24", "Rs 600,000", "2.5%", "6", "Rs 6,000,000"],
  ["2022-23", "Rs 600,000", "2.5%", "7", "Rs 12,000,000"],
  ["2021-22", "Rs 600,000", "5%", "12", "Rs 75,000,000"],
];

const sameSalary = [
  ["2026-27", "Rs 276,000", "Rs 23,000"],
  ["2025-26", "Rs 300,000", "Rs 25,000"],
  ["2024-25", "Rs 380,000", "about Rs 31,667"],
  ["2023-24", "Rs 300,000", "Rs 25,000"],
  ["2022-23", "Rs 285,000", "Rs 23,750"],
  ["2021-22", "Rs 282,500", "about Rs 23,542"],
];

const faqs = [
  [
    "Which year’s slabs should I use?",
    "Use 2026-27 for salary earned from 1 July 2026. A return filed in 2026 is for Tax Year 2026, which covers income from July 2025 to June 2026, so it uses the 2025-26 slabs. Older years are shown for reference.",
  ],
  [
    "Did the tax-free limit change over these years?",
    "No. It stayed at Rs 600,000 a year in every year shown. What changed was the rate on the slabs above it and where the top rate starts.",
  ],
  [
    "What is fixed tax in the tables?",
    "It is the tax already due on all the lower slabs. To get your yearly tax, add the slab’s rate on the income above its starting point to the fixed tax.",
  ],
  [
    "Do these slabs apply to freelancers and business owners?",
    "No. These are salaried slabs. Business individuals and other non-salaried taxpayers have their own slabs, and many freelancers pay export or withholding rates instead.",
  ],
  [
    "How reliable are the older years?",
    "The slabs for 2023-24 to 2026-27 are confirmed by several reports. The earlier years are shown for reference, and the very high slabs of 2021-22 especially should be checked against the FBR rate card if you need them for a legal purpose.",
  ],
];

export default function Page() {
  return (
    <>
      <TaxComparison />

      <div className="max-w-6xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow text-gray-700">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          How the Slabs Changed, Year by Year
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Tax year</th>
                <th className="p-3 border-b">Tax-free limit</th>
                <th className="p-3 border-b">First taxed slab</th>
                <th className="p-3 border-b">Number of slabs</th>
                <th className="p-3 border-b">35% starts above</th>
              </tr>
            </thead>
            <tbody>
              {overview.map((row) => (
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

        <p className="mb-4">
          The tax-free limit has been Rs 600,000 throughout. The first taxed slab
          fell to 1% in 2025-26, and the 2026-27 slabs reduced the rates between Rs
          2.2 million and Rs 7 million and moved the 35% slab up to Rs 7 million.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Same Salary, Different Years
        </h2>

        <p className="mb-4">
          Here is the tax on a monthly salary of Rs 250,000, which is Rs 3,000,000
          a year, under each year’s slabs.
        </p>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Tax year</th>
                <th className="p-3 border-b">Tax per year</th>
                <th className="p-3 border-b">Tax per month</th>
              </tr>
            </thead>
            <tbody>
              {sameSalary.map((row) => (
                <tr key={row[0]} className="border-b">
                  <td className="p-3">{row[0]}</td>
                  <td className="p-3">{row[1]}</td>
                  <td className="p-3">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-4 text-sm">
          Figures use taxable salary only and ignore allowances, rebates and
          employer adjustments. Rates are as reported for each year’s Finance Act
          and can change in any budget, so compare them with the FBR rate card.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Use the Slabs
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <a href="/tax-slab-finder-pakistan" className="text-green-700 font-semibold hover:underline">
              Tax Slab Finder
            </a>{" "}
            to find your slab from your salary
          </li>
          <li>
            <a href="/" className="text-green-700 font-semibold hover:underline">
              Income Tax Calculator
            </a>{" "}
            for yearly and monthly tax in any year
          </li>
          <li>
            <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-700 font-semibold hover:underline">
              2026-27 slabs guide
            </a>{" "}
            with worked examples
          </li>
          <li>
            <a href="/blog/how-to-file-tax-return-online" className="text-green-700 font-semibold hover:underline">
              How to file your return on IRIS
            </a>
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq[0]}>
              <h3 className="text-lg font-semibold mb-1 text-gray-900">{faq[0]}</h3>
              <p>{faq[1]}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-sm mt-8">
          Last updated December 2026. Rates are as reported for each year’s Finance
          Act and may change. This page is general information, not tax advice.
          Always confirm the latest rules with the Federal Board of Revenue (FBR)
          before making financial decisions.
        </p>
      </div>
    </>
  );
}
