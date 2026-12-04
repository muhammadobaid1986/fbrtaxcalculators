export const metadata = {
  title: "Monthly Tax Calculator Pakistan 2026-27 | Tax on Any Salary",
  description:
    "Monthly salary tax in Pakistan for 2026-27: a table of monthly tax and take-home pay from Rs 50,000 to Rs 500,000, how the monthly figure is worked out, and a link to our income tax calculator.",
};

const table = [
  ["Rs 50,000", "Rs 600,000", "Rs 0", "Rs 0", "Rs 50,000"],
  ["Rs 75,000", "Rs 900,000", "Rs 3,000", "Rs 250", "Rs 74,750"],
  ["Rs 100,000", "Rs 1,200,000", "Rs 6,000", "Rs 500", "Rs 99,500"],
  ["Rs 150,000", "Rs 1,800,000", "Rs 72,000", "Rs 6,000", "Rs 144,000"],
  ["Rs 200,000", "Rs 2,400,000", "Rs 156,000", "Rs 13,000", "Rs 187,000"],
  ["Rs 250,000", "Rs 3,000,000", "Rs 276,000", "Rs 23,000", "Rs 227,000"],
  ["Rs 300,000", "Rs 3,600,000", "Rs 416,000", "Rs 34,667", "Rs 265,333"],
  ["Rs 400,000", "Rs 4,800,000", "Rs 744,000", "Rs 62,000", "Rs 338,000"],
  ["Rs 500,000", "Rs 6,000,000", "Rs 1,104,000", "Rs 92,000", "Rs 408,000"],
];

const faqs = [
  [
    "How is monthly income tax calculated in Pakistan?",
    "Multiply your monthly taxable salary by 12, apply the 2026-27 slabs to get the tax for the year, then divide by 12. The first Rs 600,000 a year, which is Rs 50,000 a month, is tax-free.",
  ],
  [
    "Is the monthly tax on my payslip always exactly one-twelfth?",
    "Not always. Employers estimate your annual tax and usually deduct about one-twelfth each month. If your pay changes during the year, for example through a bonus or raise, the monthly deduction can change too, and the final tax is settled for the whole year.",
  ],
  [
    "At what monthly salary does tax start?",
    "Above Rs 50,000 a month. Tax applies only to the amount over the limit, at 1% up to Rs 100,000 a month, so a salary just over Rs 50,000 pays very little.",
  ],
  [
    "Does filer status change my monthly salary tax?",
    "No. Salary slabs are the same for filers and non-filers. Filer status changes other withholding taxes, such as on bank profit and property.",
  ],
  [
    "Does this table include allowances and bonuses?",
    "No. It uses taxable monthly salary only. Allowances, bonuses, rebates and employer adjustments can change your actual deduction, so check your payslip.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
      <h1 className="text-4xl font-bold mb-6">
        Monthly Tax Calculator Pakistan 2026-27
      </h1>

      <p className="mb-4 text-gray-700">
        Salaried people in Pakistan are taxed on their yearly income, and the tax
        is then collected a month at a time. This page shows how much tax and
        take-home pay to expect on common monthly salaries for 2026-27, explains
        how the monthly figure is worked out, and links to our calculator for any
        other salary.
      </p>

      <div className="mt-6 mb-6 p-6 bg-green-50 rounded-xl text-center">
        <h2 className="text-2xl font-bold mb-3">
          Want an exact figure for your salary?
        </h2>

        <a
          href="/"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Open Income Tax Calculator
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Monthly Tax by Salary, 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Monthly salary</th>
              <th className="p-3 border-b">Annual salary</th>
              <th className="p-3 border-b">Tax per year</th>
              <th className="p-3 border-b">Tax per month</th>
              <th className="p-3 border-b">Take-home per month</th>
            </tr>
          </thead>
          <tbody>
            {table.map((row) => (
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

      <p className="mb-4 text-gray-700 text-sm">
        Figures use taxable salary only, are rounded to the nearest rupee, and
        ignore allowances, rebates and employer adjustments. Rates are as reported
        for the Finance Act 2026 and can change in any budget, so compare them with
        the current FBR rate card.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How Monthly Tax Is Calculated
      </h2>

      <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-700">
        <li>Multiply your monthly taxable salary by 12 to get the annual income.</li>
        <li>
          Apply the 2026-27 slabs. The first Rs 600,000 is tax-free, and each rate
          applies only to the part of your income inside that slab.
        </li>
        <li>Divide the yearly tax by 12 to get the monthly tax.</li>
        <li>Subtract the monthly tax from your monthly salary to get take-home pay.</li>
      </ol>

      <p className="mb-4 text-gray-700">
        Example: on Rs 250,000 a month the annual income is Rs 3,000,000. That falls
        in the slab from Rs 2,200,000 to Rs 3,200,000, where the tax is Rs 116,000
        plus 20% of the amount above Rs 2,200,000. That is Rs 116,000 + Rs 160,000 =
        Rs 276,000 a year, or Rs 23,000 a month. The full slab table is in our{" "}
        <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-600 font-semibold hover:underline">
          2026-27 slabs guide
        </a>
        , and more working is in{" "}
        <a href="/blog/how-to-calculate-income-tax" className="text-green-600 font-semibold hover:underline">
          how to calculate income tax
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Detailed Pages for Common Salaries
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>
          <a href="/income-tax-on-100000-salary-pakistan" className="text-green-600 font-semibold hover:underline">
            Tax on a Rs 100,000 salary
          </a>
        </li>
        <li>
          <a href="/income-tax-on-150000-salary-pakistan" className="text-green-600 font-semibold hover:underline">
            Tax on a Rs 150,000 salary
          </a>
        </li>
        <li>
          <a href="/income-tax-on-200000-salary-pakistan" className="text-green-600 font-semibold hover:underline">
            Tax on a Rs 200,000 salary
          </a>
        </li>
        <li>
          <a href="/income-tax-on-250000-salary-pakistan" className="text-green-600 font-semibold hover:underline">
            Tax on a Rs 250,000 salary
          </a>
        </li>
        <li>
          <a href="/income-tax-on-300000-salary-pakistan" className="text-green-600 font-semibold hover:underline">
            Tax on a Rs 300,000 salary
          </a>
        </li>
      </ul>

      <p className="mb-4 text-gray-700">
        To see take-home pay for any salary, use the{" "}
        <a href="/salary-after-tax-calculator" className="text-green-600 font-semibold hover:underline">
          Salary After Tax Calculator
        </a>
        . If your salary is close to the limit, read about the{" "}
        <a href="/blog/tax-free-salary-pakistan" className="text-green-600 font-semibold hover:underline">
          tax-free salary limit
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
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
        Last updated December 2026. Rates are as reported for the Finance Act 2026
        and may change. This page is general information, not tax advice. Always
        confirm the latest rules with the Federal Board of Revenue (FBR) before
        making financial decisions.
      </p>
    </div>
  );
}
