import GuideFooter from "../../../components/GuideFooter";

export const metadata = {
  title: "How to Calculate Income Tax in Pakistan 2026-27: Step-by-Step with Examples",
  description:
    "How to calculate salary income tax in Pakistan for 2026-27 step by step, with a slab-by-slab example and worked examples for Rs 1.2 million, 1.8 million, 3 million and 4.8 million a year.",
};

const slabWork = [
  ["First Rs 600,000", "0%", "Rs 0"],
  ["Next Rs 600,000 (to Rs 1,200,000)", "1%", "Rs 6,000"],
  ["Next Rs 1,000,000 (to Rs 2,200,000)", "11%", "Rs 110,000"],
  ["Last Rs 800,000 (to Rs 3,000,000)", "20%", "Rs 160,000"],
  ["Total tax for the year", "", "Rs 276,000"],
];

const examples = [
  ["Rs 100,000", "Rs 1,200,000", "1% of Rs 600,000 (the part above Rs 600,000)", "Rs 6,000", "Rs 500"],
  ["Rs 150,000", "Rs 1,800,000", "Rs 6,000 + 11% of Rs 600,000", "Rs 72,000", "Rs 6,000"],
  ["Rs 250,000", "Rs 3,000,000", "Rs 116,000 + 20% of Rs 800,000", "Rs 276,000", "Rs 23,000"],
  ["Rs 400,000", "Rs 4,800,000", "Rs 541,000 + 29% of Rs 700,000", "Rs 744,000", "Rs 62,000"],
];

const faqs = [
  [
    "What is the tax-free income limit in Pakistan for 2026-27?",
    "Annual taxable income up to Rs 600,000 (Rs 50,000 a month) is tax-free for salaried individuals.",
  ],
  [
    "How is income tax deducted from salary?",
    "Your employer estimates your annual tax from your projected taxable income and the FBR slabs, then deducts about one-twelfth of it each month. The final amount is settled for the whole year.",
  ],
  [
    "Is tax calculated on my whole salary at one rate?",
    "No. Pakistan uses marginal slabs, so only the part of your income inside each band is taxed at that band’s rate.",
  ],
  [
    "Does filer status change my salary tax?",
    "No. Salary slabs are the same for filers and non-filers. Filer status affects other withholding taxes.",
  ],
  [
    "Where can I check the official slabs?",
    "The Federal Board of Revenue publishes the income tax rate card and the Finance Act. Compare any summary, including this one, with the official source.",
  ],
];

export default function Page() {
  return (
    <div className="bg-white p-8 rounded-2xl shadow mt-6 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">
        How to Calculate Income Tax in Pakistan 2026-27: Step by Step
      </h1>

      <p className="mb-4 text-gray-700">
        Salary income tax in Pakistan is worked out from your annual taxable income
        and the slabs in the Finance Act 2026. The system is marginal, so only the
        part of your income that falls inside each band is taxed at that band’s
        rate. This guide shows the method in four steps and then works through
        real examples, so you can check your own payslip.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Step 1: Find Your Annual Taxable Income
      </h2>

      <p className="mb-4 text-gray-700">
        Multiply your monthly taxable salary by 12. For a monthly salary of Rs
        100,000 the annual figure is Rs 1,200,000. Taxable salary means your pay
        after exempt allowances and approved deductions, so check your payslip or
        ask your employer how each part is treated.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Step 2: Find Your Slab
      </h2>

      <p className="mb-4 text-gray-700">
        Match your annual income to the 2026-27 slabs. The first Rs 600,000 is
        tax-free, and the rate rises in steps to 35% for income above Rs 7
        million. The complete table, with the fixed amount for each slab, is in our{" "}
        <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-600 font-semibold hover:underline">
          2026-27 income tax slabs guide
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Step 3: Apply the Marginal Rates
      </h2>

      <p className="mb-4 text-gray-700">
        There are two ways to get the same answer. You can tax each band one by
        one, or you can take the fixed amount for your slab and add the slab’s
        percentage on the income above its starting point. Here is the first
        method for an annual income of Rs 3,000,000.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Part of income</th>
              <th className="p-3 border-b">Rate</th>
              <th className="p-3 border-b">Tax</th>
            </tr>
          </thead>
          <tbody>
            {slabWork.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        The shortcut gives the same Rs 276,000: Rs 3,000,000 falls in the slab from
        Rs 2,200,000 to Rs 3,200,000, where the tax is Rs 116,000 plus 20% of the
        amount above Rs 2,200,000. That is Rs 116,000 + 20% of Rs 800,000.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Step 4: Find the Monthly Tax
      </h2>

      <p className="mb-4 text-gray-700">
        Divide the yearly tax by 12. For Rs 276,000 that is Rs 23,000 a month.
        Employers usually deduct this amount from your salary each month under
        withholding rules, and the final figure is settled for the full year.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Worked Examples for 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Monthly salary</th>
              <th className="p-3 border-b">Annual salary</th>
              <th className="p-3 border-b">Working</th>
              <th className="p-3 border-b">Tax per year</th>
              <th className="p-3 border-b">Tax per month</th>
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

      <p className="mb-4 text-gray-700 text-sm">
        Figures use taxable salary only and ignore allowances, rebates and employer
        adjustments. Rates are as reported for the Finance Act 2026 and can change
        in any budget, so compare them with the current FBR rate card.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What Can Change Your Final Tax
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>Allowances and deductions that reduce taxable income</li>
        <li>Income from other sources, such as rent or business</li>
        <li>A change of slabs in a new Finance Act</li>
        <li>
          Filer status, which does not change salary tax but does change other
          withholding taxes (see{" "}
          <a href="/blog/filer-vs-non-filer" className="text-green-600 font-semibold hover:underline">
            filer vs non-filer
          </a>
          )
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Use the Calculator Instead
      </h2>

      <p className="mb-4 text-gray-700">
        Skip the manual work with our{" "}
        <a href="/" className="text-green-600 font-semibold hover:underline">
          Income Tax Calculator
        </a>{" "}
        or the{" "}
        <a href="/monthly-tax-calculator-pakistan" className="text-green-600 font-semibold hover:underline">
          Monthly Tax Calculator
        </a>
        . To see your take-home pay, use the{" "}
        <a href="/salary-after-tax-calculator" className="text-green-600 font-semibold hover:underline">
          Salary After Tax Calculator
        </a>
        . Not sure whether your pay is taxed at all? Read about the{" "}
        <a href="/blog/tax-free-salary-pakistan" className="text-green-600 font-semibold hover:underline">
          tax-free salary limit
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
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

      <p className="text-gray-500 text-sm mt-8">
        Last updated December 2026. Rates are as reported for the Finance Act 2026
        and may change. This guide is general information, not tax advice. Always
        confirm the latest rules with the Federal Board of Revenue (FBR) before
        making financial decisions.
      </p>

      <GuideFooter />
    </div>
  );
}
