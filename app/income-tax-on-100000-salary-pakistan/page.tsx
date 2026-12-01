export const metadata = {
  title: "Income Tax on Rs.100,000 Salary in Pakistan (2026-27)",
  description:
    "Income tax on Rs.100,000 monthly salary in Pakistan for 2026-27: yearly tax Rs.6,000, monthly tax Rs.500, take-home Rs.99,500, with slab-by-slab working and a comparison with earlier years.",
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Income Tax on Rs.100,000 Salary in Pakistan (2026-27)
      </h1>

      <p className="mb-4 text-gray-700">
        If you earn Rs.100,000 per month, your annual salary is Rs.1,200,000.
        Under the salaried income tax slabs for tax year 2026-27 (Finance Act
        2026, effective from 1 July 2026), your income tax is Rs.6,000 per
        year, which is Rs.500 per month. Your take-home salary after income tax
        is Rs.99,500 per month.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Salary Summary (Tax Year 2026-27)
      </h2>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <tbody>
            <tr className="border">
              <td className="p-3 font-semibold">Monthly salary</td>
              <td className="p-3">Rs.100,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Annual salary</td>
              <td className="p-3">Rs.1,200,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Annual income tax</td>
              <td className="p-3">Rs.6,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Monthly income tax</td>
              <td className="p-3">Rs.500</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Monthly take-home salary</td>
              <td className="p-3">Rs.99,500</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Yearly take-home salary</td>
              <td className="p-3">Rs.1,194,000</td>
            </tr>
            <tr className="border">
              <td className="p-3 font-semibold">Effective tax rate</td>
              <td className="p-3">0.5%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How the Tax on Rs.1,200,000 Is Calculated
      </h2>

      <p className="mb-4 text-gray-700">
        Pakistan uses a marginal system. Each part of your annual income is
        taxed at the rate of the slab it falls in, not at one rate on the whole
        amount. For Rs.1,200,000 the working is:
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
            <tr className="bg-green-50 font-semibold">
              <td className="border p-3">Total</td>
              <td className="border p-3">Rs.1,200,000</td>
              <td className="border p-3"></td>
              <td className="border p-3">Rs.6,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        There is also a shortcut. For income between Rs.600,000 and
        Rs.1,200,000 the tax is 1% of the amount above Rs.600,000. So 1% of
        Rs.600,000 gives Rs.6,000. Divide by 12 to get the monthly deduction of
        Rs.500.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        2026-27 Compared With Earlier Years
      </h2>

      <p className="mb-4 text-gray-700">
        The 1% rate for income between Rs.600,001 and Rs.1,200,000 was
        introduced in 2025-26. Before that, in 2024-25, the same slab was taxed
        at 5%. For a Rs.100,000 monthly salary the tax in 2025-26 and 2026-27
        is the same, but it is much lower than it was in 2024-25.
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Tax year</th>
              <th className="border p-3 text-left">Rate in this slab</th>
              <th className="border p-3 text-left">Yearly tax</th>
              <th className="border p-3 text-left">Monthly tax</th>
              <th className="border p-3 text-left">Monthly take-home</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">2024-25</td>
              <td className="border p-3">5%</td>
              <td className="border p-3">Rs.30,000</td>
              <td className="border p-3">Rs.2,500</td>
              <td className="border p-3">Rs.97,500</td>
            </tr>
            <tr>
              <td className="border p-3">2025-26</td>
              <td className="border p-3">1%</td>
              <td className="border p-3">Rs.6,000</td>
              <td className="border p-3">Rs.500</td>
              <td className="border p-3">Rs.99,500</td>
            </tr>
            <tr>
              <td className="border p-3">2026-27</td>
              <td className="border p-3">1%</td>
              <td className="border p-3">Rs.6,000</td>
              <td className="border p-3">Rs.500</td>
              <td className="border p-3">Rs.99,500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        When Does Salary Tax Start?
      </h2>

      <p className="mb-4 text-gray-700">
        The first Rs.600,000 of annual income is exempt, which is Rs.50,000 per
        month. If your monthly salary is Rs.50,000 or less you pay no income
        tax on it. Every rupee above that is taxed according to the slabs, so
        at Rs.100,000 a month only the portion above Rs.50,000 a month is
        taxed, and at just 1%.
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
        Keep Your Records
      </h2>

      <p className="mb-4 text-gray-700">
        Keep your salary slips, the tax deduction certificate from your
        employer and your bank records, because you need them when you file
        your return. If you are unsure about any deduction on your payslip, ask
        your employer&apos;s payroll team or a tax adviser.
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
            How much tax is deducted on a Rs.100,000 salary in Pakistan?
          </p>
          <p>
            In tax year 2026-27 the income tax is Rs.6,000 per year, which is
            Rs.500 per month.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            What is the take-home salary on Rs.100,000?
          </p>
          <p>
            Rs.99,500 per month after income tax. Other deductions such as
            provident fund or EOBI are not included in this figure.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Up to what monthly salary is there no income tax?
          </p>
          <p>
            Annual income up to Rs.600,000 is exempt for salaried individuals,
            which is Rs.50,000 per month.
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
            Is tax lower in 2026-27 than in 2025-26 on this salary?
          </p>
          <p>
            No, it is the same: Rs.6,000 a year in both years. The big drop
            happened in 2025-26, when the rate for this slab fell from 5% to
            1%.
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
          <li><a href="/income-tax-on-150000-salary-pakistan" className="text-green-600">Income Tax on Rs.150,000 Salary</a></li>
          <li><a href="/income-tax-on-200000-salary-pakistan" className="text-green-600">Income Tax on Rs.200,000 Salary</a></li>
          <li><a href="/monthly-tax-calculator-pakistan" className="text-green-600">Monthly Tax Calculator</a></li>
          <li><a href="/" className="text-green-600">Income Tax Calculator</a></li>
        </ul>
      </div>

    </div>
  );
}
