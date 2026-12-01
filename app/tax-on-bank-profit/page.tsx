export const metadata = {
  title: "Tax on Bank Profit in Pakistan (2026-27): Filer vs Non-Filer Rates",
  description:
    "How much tax is deducted on bank profit in Pakistan for 2026-27? Rates for filers and non-filers, worked examples on savings accounts and term deposits, and how filer status changes the deduction.",
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Tax on Bank Profit in Pakistan (2026-27): Filer vs Non-Filer Rates
      </h1>

      <p className="mb-4 text-gray-700">
        When a bank credits profit on your savings account or term deposit, it
        deducts income tax before the money reaches you. For 2026-27 the
        rate reported for profit paid by a bank is 20% for filers and 40% for
        non-filers. That means a non-filer loses twice as much of the same
        profit. This guide shows the rates, two worked examples and what you
        can do about it.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Bank Profit Tax Rates for 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Type of profit</th>
              <th className="border p-3 text-left">Filer (on ATL)</th>
              <th className="border p-3 text-left">Non-filer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Profit paid by a bank on a savings account or deposit</td>
              <td className="border p-3">20%</td>
              <td className="border p-3">40%</td>
            </tr>
            <tr>
              <td className="border p-3">Other profit on debt (for example, some savings scheme profit)</td>
              <td className="border p-3">15%</td>
              <td className="border p-3">30%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        The tax is deducted by the bank under Section 151 of the Income Tax
        Ordinance 2001 at the moment the profit is credited. Rates are as
        reported for the Finance Act 2026. Always compare them with the
        current FBR withholding tax rate card before you act on them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Example 1: Rs.2,000,000 in a Savings Account
      </h2>

      <p className="mb-4 text-gray-700">
        Suppose you keep Rs.2,000,000 in a savings account that pays 10% a year.
        Your yearly profit is Rs.200,000.
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left"></th>
              <th className="border p-3 text-left">Filer</th>
              <th className="border p-3 text-left">Non-filer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Profit for the year</td>
              <td className="border p-3">Rs.200,000</td>
              <td className="border p-3">Rs.200,000</td>
            </tr>
            <tr>
              <td className="border p-3">Tax rate</td>
              <td className="border p-3">20%</td>
              <td className="border p-3">40%</td>
            </tr>
            <tr>
              <td className="border p-3">Tax deducted</td>
              <td className="border p-3">Rs.40,000</td>
              <td className="border p-3">Rs.80,000</td>
            </tr>
            <tr className="bg-green-50 font-semibold">
              <td className="border p-3">Profit you keep</td>
              <td className="border p-3">Rs.160,000</td>
              <td className="border p-3">Rs.120,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Example 2: Rs.500,000 in a Term Deposit
      </h2>

      <p className="mb-4 text-gray-700">
        If you place Rs.500,000 in a term deposit paying 8% a year, the profit
        is Rs.40,000. A filer has Rs.8,000 deducted and keeps Rs.32,000. A
        non-filer has Rs.16,000 deducted and keeps Rs.24,000. The smaller the
        deposit, the smaller the rupee gap, but the non-filer always loses
        double the percentage.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Is the Tax Final?
      </h2>

      <p className="mb-4 text-gray-700">
        For individuals, profit on debt up to Rs.5 million in a year is
        generally treated as a final tax under Section 7B. A final tax settles
        your liability on that income, so it is not adjusted against your other
        tax and not refunded. Profit above Rs.5 million falls under the normal
        tax rules. How your own case is treated can depend on your total
        income, so ask a tax adviser if the amounts are large.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How Filer Status Is Decided
      </h2>

      <p className="mb-4 text-gray-700">
        Banks check whether your name is on the Active Taxpayer List (ATL)
        published by FBR. If your CNIC is on the list when the profit is
        credited, the filer rate applies. If it is not, the non-filer rate
        applies, even if you filed a return recently, because the list is
        updated on a schedule. You can see how to check your status in our{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 underline">
          ATL status guide
        </a>{" "}
        and how to join the list in our{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 underline">
          guide to becoming a filer
        </a>.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What to Do If the Wrong Rate Was Deducted
      </h2>

      <p className="mb-4 text-gray-700">
        If you are on the ATL but the bank applied the non-filer rate, first
        confirm your status on the FBR list and keep a screenshot with the
        date. Then ask the bank to correct the deduction and to apply the
        filer rate from the next credit. Keep the profit certificate the bank
        issues each year, because it shows how much tax was deducted.
      </p>

      <div className="mt-8 p-6 bg-green-50 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-3">
          Try Our Withholding Tax Calculator
        </h3>
        <p className="mb-4 text-gray-700">
          Enter your profit amount to estimate the tax deducted for a filer and
          a non-filer.
        </p>
        <a
          href="/withholding-tax-calculator"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Open Withholding Tax Calculator
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <p className="font-semibold">
            How much tax does a bank deduct on profit in Pakistan?
          </p>
          <p>
            For 2026-27 the reported rate on profit paid by a bank is 20% for
            filers and 40% for non-filers, deducted when the profit is
            credited.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Do Islamic banks deduct the same tax?
          </p>
          <p>
            Profit from Islamic savings accounts is generally treated like
            conventional bank profit for tax purposes, so the same filer and
            non-filer rates are normally applied.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Can I get the deducted tax refunded?
          </p>
          <p>
            Not if it is a final tax. Final tax is not adjusted or refunded. If
            the deduction was made at the wrong rate because of an ATL error,
            ask the bank to correct it.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Does becoming a filer change the rate immediately?
          </p>
          <p>
            Only once your name appears on the Active Taxpayer List. Until then
            the bank continues to apply the non-filer rate.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Is tax deducted on profit under Rs.5 million?
          </p>
          <p>
            Yes. The bank deducts tax on every profit credit. For individuals,
            profit up to Rs.5 million a year is generally a final tax.
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-500">
        Last updated December 2026. Rates are as reported for the Finance Act
        2026 and may change. Always confirm the latest rates with the Federal
        Board of Revenue (FBR) before making financial decisions.
      </p>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Related Guides
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li><a href="/filer-vs-non-filer-2026" className="text-green-600">Filer vs Non-Filer in Pakistan</a></li>
          <li><a href="/how-to-become-a-filer" className="text-green-600">How to Become a Filer</a></li>
          <li><a href="/atl-status-check-pakistan" className="text-green-600">How to Check ATL Status</a></li>
          <li><a href="/withholding-tax-calculator" className="text-green-600">Withholding Tax Calculator</a></li>
          <li><a href="/" className="text-green-600">Income Tax Calculator</a></li>
        </ul>
      </div>

    </div>
  );
}
