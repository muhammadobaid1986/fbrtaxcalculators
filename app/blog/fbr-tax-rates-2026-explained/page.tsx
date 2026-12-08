export const metadata = {
  title: "FBR Tax Rates 2026-27 at a Glance: Salary, Bank Profit, Prize Bonds and More",
  description:
    "A one-page summary of FBR tax rates for 2026-27 in Pakistan: salaried slabs, bank profit, prize bonds, freelancers, cash withdrawal and vehicle registration tax, with filer and non-filer differences.",
};

const salary = [
  ["Up to Rs 600,000", "0%"],
  ["Rs 600,001 to Rs 1,200,000", "1%"],
  ["Rs 1,200,001 to Rs 2,200,000", "11%"],
  ["Rs 2,200,001 to Rs 3,200,000", "20%"],
  ["Rs 3,200,001 to Rs 4,100,000", "25%"],
  ["Rs 4,100,001 to Rs 5,600,000", "29%"],
  ["Rs 5,600,001 to Rs 7,000,000", "32%"],
  ["Above Rs 7,000,000", "35%"],
];

const other = [
  ["Profit on bank deposits", "20%", "40%", "/tax-on-bank-profit"],
  ["Prize bond winnings (Section 156)", "15%", "30%", "/tax-on-prize-bonds-pakistan"],
  ["Freelancer export income (Section 154A)", "0.25% if PSEB-registered, otherwise 1%", "0.25% if PSEB-registered, otherwise 1%", "/tax-on-freelancers-pakistan"],
  ["Cash withdrawal above Rs 50,000 a day (Section 231AB)", "0%", "0.8%", "/tax-on-remittances-pakistan"],
  [
    "Vehicle registration or purchase (Section 231B), by engine size",
    "0.5% (up to 850cc) to 12% (above 3,000cc) of vehicle value",
    "1.5% to 36% of vehicle value (three times the filer rate)",
    "/tax-on-car-registration",
  ],
];

const faqs = [
  [
    "What is the highest income tax rate in Pakistan for 2026-27?",
    "For salaried individuals the top rate is 35%, and it now applies only to income above Rs 7 million a year.",
  ],
  [
    "Are FBR tax rates the same for filers and non-filers?",
    "No. Salary slabs are the same, but many withholding taxes, such as profit on bank deposits and prize bonds, are charged at a higher rate on non-filers. Our filer vs non-filer guide compares them.",
  ],
  [
    "How much tax is charged when I register a vehicle?",
    "Under Section 231B the tax is a percentage of the vehicle value and depends on engine size. For a filer it runs from 0.5% for vehicles up to 850cc to 12% for vehicles above 3,000cc. A non-filer pays three times the filer rate. A separate fixed tax applies when a vehicle is transferred. See our car registration guide for the full table.",
  ],
  [
    "Where do I find the official rates?",
    "The Federal Board of Revenue publishes the income tax rate card and the Finance Act on its website. Always compare any summary, including this one, with the official source.",
  ],
  [
    "Do these rates change every year?",
    "They can. Each Finance Act may change slabs and withholding rates, so check the current rate card before you act.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
      <h1 className="text-3xl font-bold mb-6">
        FBR Tax Rates 2026-27 at a Glance
      </h1>

      <p className="mb-4 text-gray-700">
        Pakistan’s tax rates for 2026-27 come from the Finance Act 2026. Salaried
        people pay tax by slab, while income such as bank profit, prize bonds and
        freelance receipts is taxed through withholding rates that often depend on
        whether you are on the Active Taxpayer List. This page puts the main rates
        in one place and links to a full guide for each.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Salaried Individuals: Marginal Rates 2026-27
      </h2>

      <p className="mb-4 text-gray-700">
        Each rate applies only to the part of your income inside that band. The
        first Rs 600,000 a year is tax-free. For the fixed amounts, worked examples
        and a comparison with 2025-26, read the{" "}
        <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-600 font-semibold">
          full slabs guide
        </a>
        .
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Annual taxable income</th>
              <th className="p-3 border-b">Rate on that band</th>
            </tr>
          </thead>
          <tbody>
            {salary.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Other Common Taxes: Filer and Non-Filer
      </h2>

      <p className="mb-4 text-gray-700">
        These are the most searched withholding taxes. A filer is a person on the
        Active Taxpayer List, and a non-filer is someone who is not.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Tax</th>
              <th className="p-3 border-b">Filer</th>
              <th className="p-3 border-b">Non-filer</th>
              <th className="p-3 border-b">Guide</th>
            </tr>
          </thead>
          <tbody>
            {other.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
                <td className="p-3">
                  <a href={row[3]} className="text-green-600 font-semibold">
                    Read
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700 text-sm">
        Vehicle registration tax is a percentage of the vehicle value and rises
        with engine size, so the table shows the lowest and highest rates. A
        separate fixed amount applies when a vehicle is transferred. Rates are as
        reported for the Finance Act 2026 and can change in any budget, so compare
        them with the current FBR rate card before you act.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Why Filer Status Matters
      </h2>

      <p className="mb-4 text-gray-700">
        For salary slabs, filer status makes no difference. For most withholding
        taxes, though, a non-filer pays a higher rate, and some taxes, such as the
        cash withdrawal tax, apply only to non-filers. Becoming a filer is usually
        the cheapest fix. Start with how to{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 font-semibold">
          become a filer
        </a>{" "}
        and check your status with the{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 font-semibold">
          ATL status guide
        </a>
        . For a side-by-side view, see{" "}
        <a href="/filer-vs-non-filer" className="text-green-600 font-semibold">
          filer vs non-filer
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Calculate Your Tax
      </h2>

      <p className="mb-4 text-gray-700">
        Use our{" "}
        <a href="/" className="text-green-600 font-semibold">
          Income Tax Calculator
        </a>{" "}
        for an exact salary figure, or the{" "}
        <a href="/salary-after-tax-calculator" className="text-green-600 font-semibold">
          Salary After Tax Calculator
        </a>{" "}
        to see your take-home pay. For bank profit, dividends, property and other
        payments, try the{" "}
        <a href="/withholding-tax-calculator" className="text-green-600 font-semibold">
          Withholding Tax Calculator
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
