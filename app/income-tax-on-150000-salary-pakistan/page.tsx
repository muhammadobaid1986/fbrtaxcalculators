export const metadata = {
  title: "Income Tax on Rs.150,000 Salary in Pakistan (2026-27)",
  description:
    "Income tax on Rs.150,000 monthly salary in Pakistan for 2026-27: yearly tax Rs.72,000, monthly tax Rs.6,000, take-home Rs.144,000, with slab-by-slab working and a comparison with earlier years.",
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Income Tax on Rs.150,000 Salary in Pakistan (2026-27)
      </h1>

      <p className="mb-4 text-gray-700">
        If you earn Rs.150,000 per month, your annual salary is Rs.1,800,000.
        Under the salaried income tax slabs for tax year 2026-27 (Finance Act
        2026, effective from 1 July 2026), your income tax is Rs.72,000 per
        year, which is Rs.6,000 per month. Your take-home salary after income
        tax is Rs.144,000 per month.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Salary Summary (Tax Year 2026-27)
      </h2>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <tbody>
            <tr className="border">
              <td className="p-3 font-semibold">Monthly salary</td>
              <td className="p-3">Rs.150,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Annual salary</td>
              <td className="p-3">Rs.1,800,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Annual income tax</td>
              <td className="p-3">Rs.72,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Monthly income tax</td>
              <td className="p-3">Rs.6,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Monthly take-home salary</td>
              <td className="p-3">Rs.144,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Yearly take-home salary</td>
              <td className="p-3">Rs.1,728,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Effective tax rate</td>
              <td className="p-3">4.0%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How the Tax on Rs.1,800,000 Is Calculated
      </h2>

      <p className="mb-4 text-gray-700">
        Pakistan uses a marginal system. Each part of your annual income is
        taxed at the rate of the slab it falls in, not at one rate on the whole
        amount. For Rs.1,800,000 the working is:
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Slab</th>
              <th className="border p-3 text-left">Income in slab</th>
              <th className="border p-3 text-left">Rate</th>
              <th className="border p-3 text-left">Tax</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Up to Rs.600,000</td>
              <td className="border p-3">Rs.600,000</td>
              <td className="border p-3">0%</td>
              <td className="border p-3">Rs.0</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.600,001 to Rs.1,200,000</td>
              <td className="border p-3">Rs.600,000</td>
              <td className="border p-3">1%</td>
              <td className="border p-3">Rs.6,000</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.1,200,001 to Rs.1,800,000</td>
              <td className="border p-3">Rs.600,000</td>
              <td className="border p-3">11%</td>
              <td className="border p-3">Rs.66,000</td>
            </tr>
            <tr className="bg-green-50 font-semibold">
              <td className="border p-3">Total</td>
              <td className="border p-3">Rs.1,800,000</td>
              <td className="border p-3"></td>
              <td className="border p-3">Rs.72,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        There is also a shortcut. For income between Rs.1,200,000 and
        Rs.2,200,000 the tax is Rs.6,000 plus 11% of the amount above
        Rs.1,200,000. So Rs.6,000 + 11% of Rs.600,000 (Rs.66,000) gives
        Rs.72,000. Divide by 12 to get the monthly deduction of Rs.6,000.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        2026-27 Compared With Earlier Years
      </h2>

      <p className="mb-4 text-gray-700">
        The tax on a Rs.150,000 monthly salary is the same in 2025-26 and
        2026-27, because the slabs that apply to this income did not change
        between those two years. The big drop came in 2025-26, when the rate
        for the Rs.600,001 to Rs.1,200,000 slab fell from 5% to 1% and the rate
        for the Rs.1,200,001 to Rs.2,200,000 slab fell from 15% to 11%. Compared
        with 2024-25 the saving is Rs.48,000 a year, or Rs.4,000 a month.
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Tax year</th>
              <th className="border p-3 text-left">Yearly tax</th>
              <th className="border p-3 text-left">Monthly tax</th>
              <th className="border p-3 text-left">Monthly take-home</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">2024-25</td>
              <td className="border p-3">Rs.120,000</td>
              <td className="border p-3">Rs.10,000</td>
              <td className="border p-3">Rs.140,000</td>
            </tr>
            <tr>
              <td className="border p-3">2025-26</td>
              <td className="border p-3">Rs.72,000</td>
              <td className="border p-3">Rs.6,000</td>
              <td className="border p-3">Rs.144,000</td>
            </tr>
            <tr>
              <td className="border p-3">2026-27</td>
              <td className="border p-3">Rs.72,000</td>
              <td className="border p-3">Rs.6,000</td>
              <td className="border p-3">Rs.144,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What Happens If You Get a Raise?
      </h2>

      <p className="mb-4 text-gray-700">
        Every extra rupee of annual income between Rs.1,200,000 and Rs.2,200,000
        is taxed at 11%. That covers monthly salaries from Rs.100,000 up to
        about Rs.183,333. So a Rs.10,000 monthly raise at this level adds about
        Rs.1,100 to your monthly tax and you keep about Rs.8,900 of it. Above
        about Rs.183,333 a month the rate on the extra income becomes 20%.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Does Filer Status Change Your Salary Tax?
      </h2>

      <p className="mb-4 text-gray-700">
        The salaried slabs above apply in the same way whether or not your name
        is on the Active Taxpayer List. Filer status matters for other taxes,
        such as withholding tax on bank profit, vehicle registration and
        property purchase, where non-filers pay higher rates. You can read how
        to join the list in our{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 underline">
          guide to becoming a filer
        </a>.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Ways to Lower Your Tax Legally
      </h2>

      <p className="mb-4 text-gray-700">
        The law allows some tax credits, for example for donations to approved
        charities and contributions to approved pension schemes. The limits and
        conditions change with each Finance Act, so check the current rules on
        the FBR website or ask a tax adviser before relying on them. Keep your
        salary slips, the tax deduction certificate from your employer and your
        bank records, because you need them when you file your return.
      </p>

      <div className="mt-8 p-6 bg-green-50 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-3">
          Check Your Own Salary
        </h3>
        <p className="mb-4 text-gray-700">
          Enter any monthly salary in our calculator and choose the tax year to
          see yearly tax, monthly tax and take-home pay.
        </p>
        <a
          href="/"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Open Income Tax Calculator
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <p className="font-semibold">
            How much tax is deducted on a Rs.150,000 salary in Pakistan?
          </p>
          <p>
            In tax year 2026-27 the income tax is Rs.72,000 per year, which is
            Rs.6,000 per month.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            What is the take-home salary on Rs.150,000?
          </p>
          <p>
            Rs.144,000 per month after income tax. Other deductions such as
            provident fund or EOBI are not included in this figure.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Is tax lower in 2026-27 than in 2025-26 on this salary?
          </p>
          <p>
            No, it is the same: Rs.72,000 a year in both years. The drop came
            in 2025-26, when the rates in the lower slabs were cut.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Do non-filers pay a different salary tax?
          </p>
          <p>
            No. The salaried slabs are the same. Non-filers pay higher
            withholding tax on things like bank profit, vehicles and property.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Does this include bonuses or other income?
          </p>
          <p>
            No. The figures cover a fixed monthly salary only. Bonuses,
            allowances and other income can move you into a higher slab.
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-500">
        Last updated December 2026. Figures are estimates based on the salaried
        slabs reported for the Finance Act 2026. Always confirm the latest rates
        with the Federal Board of Revenue (FBR) before making financial
        decisions.
      </p>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Related Guides
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li><a href="/latest-budget-2026-27-tax-slabs" className="text-green-600">Budget 2026-27 Tax Slabs</a></li>
          <li><a href="/income-tax-on-100000-salary-pakistan" className="text-green-600">Income Tax on Rs.100,000 Salary</a></li>
          <li><a href="/income-tax-on-200000-salary-pakistan" className="text-green-600">Income Tax on Rs.200,000 Salary</a></li>
          <li><a href="/monthly-tax-calculator-pakistan" className="text-green-600">Monthly Tax Calculator</a></li>
          <li><a href="/" className="text-green-600">Income Tax Calculator</a></li>
        </ul>
      </div>

    </div>
  );
}
