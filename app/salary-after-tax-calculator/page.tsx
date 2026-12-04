import SalaryAfterTaxCalculator from "./SalaryAfterTaxCalculator";

export const metadata = {
  title: "Salary After Tax Calculator Pakistan 2026-27 | Take-Home Pay",
  description:
    "Calculate your monthly take-home salary after income tax in Pakistan for 2026-27 or 2025-26, with a take-home table for common salaries, the formula and FAQs.",
};

const table = [
  ["Rs 100,000", "Rs 99,500", "Rs 99,500", "No change"],
  ["Rs 150,000", "Rs 144,000", "Rs 144,000", "No change"],
  ["Rs 250,000", "Rs 225,000", "Rs 227,000", "Rs 2,000 more"],
  ["Rs 300,000", "about Rs 261,167", "about Rs 265,333", "about Rs 4,167 more"],
  ["Rs 400,000", "Rs 328,250", "Rs 338,000", "Rs 9,750 more"],
];

const faqs = [
  [
    "How is take-home salary calculated?",
    "Monthly take-home pay is your monthly salary minus the monthly income tax. The tax is worked out on your annual income with the salaried slabs and then divided by 12.",
  ],
  [
    "Why does the calculator offer two tax years?",
    "Slabs change with each Finance Act. Select 2026-27 for the year that began on 1 July 2026, and 2025-26 to see what the same salary paid in the year before.",
  ],
  [
    "Does the take-home figure include allowances and deductions?",
    "No. It uses the salary you enter and ignores allowances, rebates, provident fund and other deductions, so your payslip may differ.",
  ],
  [
    "Is take-home pay different for filers and non-filers?",
    "Salary slabs are the same for both, so the tax on your salary does not change with filer status. Filer status affects other taxes, such as on bank profit and property.",
  ],
  [
    "Is this an official FBR calculator?",
    "No. It is an independent tool based on publicly reported slabs. Always confirm the figures with the FBR rate card or your employer.",
  ],
];

export default function Page() {
  return (
    <>
      <SalaryAfterTaxCalculator />

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
        <h2 className="text-2xl font-semibold mb-4">
          How Take-Home Salary Is Calculated
        </h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-700">
          <li>Multiply your monthly salary by 12 to get the annual income.</li>
          <li>
            Apply the salaried slabs for the tax year. The first Rs 600,000 a year
            is tax-free, and each rate applies only to the part of your income
            inside that slab.
          </li>
          <li>Divide the yearly tax by 12 to get the monthly tax.</li>
          <li>Subtract the monthly tax from your monthly salary.</li>
        </ol>

        <p className="mb-4 text-gray-700">
          Example for 2026-27: on Rs 250,000 a month the annual income is Rs
          3,000,000. The tax is Rs 116,000 plus 20% of the amount above Rs
          2,200,000, which is Rs 276,000 a year or Rs 23,000 a month. Take-home pay
          is Rs 250,000 minus Rs 23,000, which is Rs 227,000 a month. The full slab
          table is in our{" "}
          <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-600 font-semibold hover:underline">
            2026-27 slabs guide
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Take-Home Pay: 2025-26 vs 2026-27
        </h2>

        <p className="mb-4 text-gray-700">
          The Finance Act 2026 lowered the rates on income from Rs 2.2 million to
          Rs 7 million a year, so higher salaries take home more in 2026-27. Slabs
          up to Rs 2.2 million are unchanged.
        </p>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Monthly salary</th>
                <th className="p-3 border-b">Take-home 2025-26</th>
                <th className="p-3 border-b">Take-home 2026-27</th>
                <th className="p-3 border-b">Change per month</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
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
          Figures use taxable salary only, are rounded to the nearest rupee, and
          ignore allowances, rebates and employer adjustments. Rates are as
          reported for the Finance Act 2026 and can change in any budget, so
          compare them with the current FBR rate card.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          More Tools and Guides
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
          <li>
            <a href="/monthly-tax-calculator-pakistan" className="text-green-600 font-semibold hover:underline">
              Monthly Tax Calculator
            </a>{" "}
            for a table of tax on common salaries
          </li>
          <li>
            <a href="/" className="text-green-600 font-semibold hover:underline">
              Income Tax Calculator
            </a>{" "}
            for yearly tax
          </li>
          <li>
            <a href="/blog/how-to-calculate-income-tax" className="text-green-600 font-semibold hover:underline">
              How to calculate income tax
            </a>{" "}
            with worked examples
          </li>
          <li>
            <a href="/blog/tax-free-salary-pakistan" className="text-green-600 font-semibold hover:underline">
              Tax-free salary limit
            </a>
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
