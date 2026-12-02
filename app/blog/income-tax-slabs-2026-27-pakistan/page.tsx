export const metadata = {
  title: "Income Tax Slabs 2026-27 Pakistan: Salaried Rates, Table and Examples",
  description:
    "Pakistan salaried income tax slabs for 2026-27 under the Finance Act 2026: full slab table, comparison with 2025-26, worked examples and how marginal tax works.",
};

const slabs = [
  ["Up to Rs 600,000", "0%"],
  ["Rs 600,001 to Rs 1,200,000", "1% of the amount above Rs 600,000"],
  ["Rs 1,200,001 to Rs 2,200,000", "Rs 6,000 + 11% of the amount above Rs 1,200,000"],
  ["Rs 2,200,001 to Rs 3,200,000", "Rs 116,000 + 20% of the amount above Rs 2,200,000"],
  ["Rs 3,200,001 to Rs 4,100,000", "Rs 316,000 + 25% of the amount above Rs 3,200,000"],
  ["Rs 4,100,001 to Rs 5,600,000", "Rs 541,000 + 29% of the amount above Rs 4,100,000"],
  ["Rs 5,600,001 to Rs 7,000,000", "Rs 976,000 + 32% of the amount above Rs 5,600,000"],
  ["Above Rs 7,000,000", "Rs 1,424,000 + 35% of the amount above Rs 7,000,000"],
];

const compare = [
  ["Rs 2.2M to Rs 3.2M", "23%", "20%"],
  ["Rs 3.2M to Rs 4.1M", "30%", "25%"],
  ["Rs 4.1M to Rs 5.6M", "35%", "29%"],
  ["Rs 5.6M to Rs 7M", "35%", "32%"],
  ["Above Rs 7M", "35%", "35%"],
];

const examples = [
  ["Rs 1,500,000 (Rs 125,000 a month)", "Rs 6,000 + 11% of Rs 300,000 = Rs 39,000", "Rs 39,000", "Rs 39,000"],
  ["Rs 3,000,000 (Rs 250,000 a month)", "Rs 116,000 + 20% of Rs 800,000 = Rs 276,000", "Rs 276,000", "Rs 300,000"],
  ["Rs 5,000,000 (about Rs 416,667 a month)", "Rs 541,000 + 29% of Rs 900,000 = Rs 802,000", "Rs 802,000", "Rs 931,000"],
];

const faqs = [
  [
    "What is the tax-free salary limit in Pakistan for 2026-27?",
    "The tax-free limit for salaried individuals stays at Rs 600,000 a year, which is Rs 50,000 a month. Income above that is taxed at the slab rates in the table above.",
  ],
  [
    "Who benefits most from the 2026-27 slabs?",
    "People earning between Rs 2.2 million and Rs 7 million a year see lower rates than in 2025-26. Slabs up to Rs 2.2 million are unchanged, and the top rate of 35% still applies, now only above Rs 7 million.",
  ],
  [
    "Is the surcharge still charged on salaried people?",
    "The Finance Act 2026 abolished the surcharge on salaried individuals. Earlier it applied to high earners, those above Rs 10 million a year.",
  ],
  [
    "Does the tax apply to my gross salary?",
    "Tax is worked out on taxable income, which is your annual salary after exempt allowances and approved deductions. Ask your employer or a tax adviser how your payslip is treated.",
  ],
  [
    "Do these slabs apply to business owners and freelancers?",
    "This page covers salaried individuals. Business individuals and other taxpayers have their own schedule, and some freelancers pay a separate withholding tax. Check the FBR rate card for your case.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
      <h1 className="text-3xl font-bold mb-6">
        Income Tax Slabs 2026-27 Pakistan: Salaried Rates, Table and Examples
      </h1>

      <p className="mb-4 text-gray-700">
        The Finance Act 2026 changed the income tax slabs for salaried individuals
        from 1 July 2026. The number of slabs went from six to eight, the rates
        between Rs 2.2 million and Rs 7 million were reduced, and the surcharge on
        the salaried class was abolished. This guide gives the full table, shows
        what changed from 2025-26 and walks through worked examples.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Salaried Income Tax Slabs 2026-27
      </h2>

      <p className="mb-4 text-gray-700">
        The tax-free limit stays at Rs 600,000 a year (Rs 50,000 a month). The
        slabs below apply to annual taxable salary.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Annual taxable income</th>
              <th className="p-3 border-b">Tax</th>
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
        Rates are as reported for the Finance Act 2026. Rates can change in any
        budget, so check the current FBR rate card before you act on them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What Changed From 2025-26
      </h2>

      <p className="mb-4 text-gray-700">
        The slabs up to Rs 2.2 million are unchanged (0%, 1% and 11%). The higher
        slabs were restructured, so a person in the middle of the range now pays
        a lower rate on the same income.
      </p>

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
            {compare.map((row) => (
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
        eight. The surcharge on the salaried class is also gone in 2026-27.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How Marginal Tax Works
      </h2>

      <p className="mb-4 text-gray-700">
        Pakistan uses a marginal system. Only the part of your income that falls
        inside a slab is taxed at that slab’s rate. Moving into a higher slab does
        not mean your whole salary is taxed at the higher rate. The fixed amount in
        each row (for example Rs 116,000) is simply the tax already due on all the
        lower slabs, so you add the percentage only on the portion above the
        starting point.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Worked Examples for 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Annual salary</th>
              <th className="p-3 border-b">Working</th>
              <th className="p-3 border-b">Tax 2026-27</th>
              <th className="p-3 border-b">Tax 2025-26</th>
            </tr>
          </thead>
          <tbody>
            {examples.map((row) => (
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

      <p className="mb-4 text-gray-700">
        On Rs 3 million the saving is Rs 24,000 a year, and on Rs 5 million it is
        Rs 129,000. At Rs 1.5 million nothing changes because that income sits in
        a slab that was not touched. These figures use taxable salary only and
        ignore allowances, rebates and employer adjustments.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Calculate Your Own Tax
      </h2>

      <p className="mb-4 text-gray-700">
        Use our{" "}
        <a href="/" className="text-green-600 font-semibold">
          Income Tax Calculator
        </a>{" "}
        or the{" "}
        <a href="/monthly-tax-calculator-pakistan" className="text-green-600 font-semibold">
          Monthly Tax Calculator
        </a>{" "}
        to get an exact figure. To see your take-home pay, try the{" "}
        <a href="/salary-after-tax-calculator" className="text-green-600 font-semibold">
          Salary After Tax Calculator
        </a>
        . We also have worked pages for specific salaries:{" "}
        <a href="/income-tax-on-100000-salary-pakistan" className="text-green-600 font-semibold">
          Rs 100,000
        </a>
        ,{" "}
        <a href="/income-tax-on-150000-salary-pakistan" className="text-green-600 font-semibold">
          Rs 150,000
        </a>
        ,{" "}
        <a href="/income-tax-on-200000-salary-pakistan" className="text-green-600 font-semibold">
          Rs 200,000
        </a>
        ,{" "}
        <a href="/income-tax-on-250000-salary-pakistan" className="text-green-600 font-semibold">
          Rs 250,000
        </a>{" "}
        and{" "}
        <a href="/income-tax-on-300000-salary-pakistan" className="text-green-600 font-semibold">
          Rs 300,000
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Frequently Asked Questions
      </h2>

      {faqs.map((faq) => (
        <div key={faq[0]} className="mb-4">
          <h3 className="text-lg font-semibold mb-1">{faq[0]}</h3>
          <p className="text-gray-700">{faq[1]}</p>
        </div>
      ))}

      <div className="mt-10 border-t pt-6">
        <p className="text-gray-700">
          For more, see the{" "}
          <a href="/latest-budget-2026-27-tax-slabs" className="text-green-600 font-semibold">
            2026-27 budget tax slabs
          </a>
          , the{" "}
          <a href="/tax-slab-comparison-pakistan" className="text-green-600 font-semibold">
            Tax Slab Comparison Tool
          </a>{" "}
          and our guide on{" "}
          <a href="/blog/how-to-calculate-income-tax" className="text-green-600 font-semibold">
            how to calculate income tax
          </a>
          .
        </p>
        <p className="text-gray-500 text-sm mt-4">
          Last updated December 2026. Rates are as reported for the Finance Act
          2026 and may change. This guide is general information, not tax advice.
          Always confirm the latest rules with the Federal Board of Revenue (FBR)
          before making financial decisions.
        </p>
      </div>
    </div>
  );
}
