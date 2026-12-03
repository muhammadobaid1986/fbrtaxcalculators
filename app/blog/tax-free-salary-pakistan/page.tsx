import Link from "next/link";

export const metadata = {
  title: "Tax Free Salary in Pakistan 2026-27: Rs 600,000 Limit and Examples",
  description:
    "Tax free salary in Pakistan for 2026-27: the Rs 600,000 annual (Rs 50,000 monthly) limit, how much tax you pay just above it, a comparison with 2024-25 and 2025-26, and FAQs.",
};

const above = [
  ["Rs 600,000", "Rs 50,000", "Rs 0", "Rs 0"],
  ["Rs 700,000", "about Rs 58,333", "Rs 1,000", "about Rs 83"],
  ["Rs 1,000,000", "about Rs 83,333", "Rs 4,000", "about Rs 333"],
  ["Rs 1,200,000", "Rs 100,000", "Rs 6,000", "Rs 500"],
  ["Rs 1,500,000", "Rs 125,000", "Rs 39,000", "Rs 3,250"],
];

const years = [
  ["2024-25", "Rs 600,000", "5%"],
  ["2025-26", "Rs 600,000", "1%"],
  ["2026-27", "Rs 600,000", "1%"],
];

const faqs = [
  [
    "What is the tax-free salary limit in Pakistan for 2026-27?",
    "Rs 600,000 a year for salaried individuals, which is Rs 50,000 a month. The limit did not change in the Finance Act 2026.",
  ],
  [
    "If I earn Rs 60,000 a month, do I pay tax on the whole salary?",
    "No. Pakistan uses marginal slabs. At Rs 60,000 a month (Rs 720,000 a year) you pay 1% only on the Rs 120,000 above Rs 600,000, which is Rs 1,200 for the year.",
  ],
  [
    "Is tax-free salary the same for filers and non-filers?",
    "Yes. Salary slabs, including the tax-free limit, are the same for filers and non-filers. Filer status matters for other taxes, such as bank profit and property.",
  ],
  [
    "Is the limit based on my gross salary?",
    "The slabs apply to taxable income, which is your annual salary after exempt allowances and approved deductions. Ask your employer or a tax adviser how your payslip is treated.",
  ],
  [
    "Can my employer deduct tax even if I am near the limit?",
    "Employers usually estimate your annual tax and deduct it in monthly instalments. The final liability is worked out for the whole year, so what is deducted in one month can differ from your exact share.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow mt-10 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">
        Tax Free Salary in Pakistan 2026-27: Rs 600,000 Limit and Examples
      </h1>

      <p className="mb-4 text-gray-700">
        For the 2026-27 tax year, a salaried person in Pakistan pays no income tax
        on the first Rs 600,000 of taxable income in a year. That is Rs 50,000 a
        month. If you earn more, tax applies only to the part above that limit, and
        the first slab above it is a low 1%. This page shows exactly how much tax
        you pay just above the limit.
      </p>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-xl mb-6 text-gray-700">
        <p>
          <b>Quick answer:</b> up to Rs 600,000 a year (Rs 50,000 a month) is
          tax-free. Rates are as reported for the Finance Act 2026 and can change in
          any budget, so check the current FBR rate card.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How Much Tax Do You Pay Just Above the Limit?
      </h2>

      <p className="mb-4 text-gray-700">
        Earning a little more than Rs 600,000 does not mean paying tax on your whole
        salary. Only the portion above the limit is taxed, at 1% up to Rs 1,200,000
        a year, and then at Rs 6,000 plus 11% of the amount above Rs 1,200,000.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Annual salary</th>
              <th className="p-3 border-b">Monthly salary</th>
              <th className="p-3 border-b">Tax per year</th>
              <th className="p-3 border-b">Tax per month</th>
            </tr>
          </thead>
          <tbody>
            {above.map((row) => (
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
        adjustments. The full slab table is in our{" "}
        <Link href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-700 font-semibold hover:underline">
          2026-27 income tax slabs guide
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Tax-Free Limit by Year
      </h2>

      <p className="mb-4 text-gray-700">
        The Rs 600,000 limit has stayed the same for the last three tax years. What
        changed is the rate charged on the next slab, from Rs 600,001 to Rs
        1,200,000.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Tax year</th>
              <th className="p-3 border-b">Tax-free limit</th>
              <th className="p-3 border-b">Rate on Rs 600,001 to Rs 1,200,000</th>
            </tr>
          </thead>
          <tbody>
            {years.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Why People Still File a Return
      </h2>

      <p className="mb-4 text-gray-700">
        Even if your salary is within the tax-free limit, filing a return puts you
        on the Active Taxpayer List (ATL). That matters because filer status lowers
        withholding tax on bank profit, prize bonds, property and cash withdrawals.
        Our{" "}
        <Link href="/blog/filer-vs-non-filer" className="text-green-700 font-semibold hover:underline">
          filer vs non-filer guide
        </Link>{" "}
        compares the rates, and{" "}
        <Link href="/how-to-become-a-filer" className="text-green-700 font-semibold hover:underline">
          how to become a filer
        </Link>{" "}
        explains the steps.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Check Your Own Salary
      </h2>

      <p className="mb-4 text-gray-700">
        Use our{" "}
        <Link href="/" className="text-green-700 font-semibold hover:underline">
          Income Tax Calculator
        </Link>
        , the{" "}
        <Link href="/monthly-tax-calculator-pakistan" className="text-green-700 font-semibold hover:underline">
          Monthly Tax Calculator
        </Link>{" "}
        or the{" "}
        <Link href="/salary-after-tax-calculator" className="text-green-700 font-semibold hover:underline">
          Salary After Tax Calculator
        </Link>{" "}
        to see tax and take-home pay for any salary.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Frequently Asked Questions
      </h2>

      <div className="space-y-5 text-gray-700">
        {faqs.map((faq) => (
          <div key={faq[0]}>
            <h3 className="font-semibold mb-1">{faq[0]}</h3>
            <p>{faq[1]}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t pt-6">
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
