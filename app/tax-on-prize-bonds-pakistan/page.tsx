export const metadata = {
  title: "Tax on Prize Bonds in Pakistan (2026-27): Filer 15%, Non-Filer 30%",
  description:
    "How much tax is deducted on prize bond winnings in Pakistan for 2026-27? Section 156 rates for filers and non-filers, worked examples, final tax treatment and what happens at encashment.",
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Tax on Prize Bonds in Pakistan (2026-27): Filer 15%, Non-Filer 30%
      </h1>

      <p className="mb-4 text-gray-700">
        If you win a prize on a prize bond in Pakistan, income tax is deducted
        from the prize before you receive it. Under Section 156 of the Income
        Tax Ordinance 2001, the rate for 2026-27 is 15% for a filer and 30% for
        a non-filer. This guide explains the rates, shows worked examples and
        covers what happens at encashment.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Prize Bond Tax Rates for 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Type of prize</th>
              <th className="border p-3 text-left">Filer (on ATL)</th>
              <th className="border p-3 text-left">Non-filer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Prize bond or crossword puzzle prize</td>
              <td className="border p-3">15%</td>
              <td className="border p-3">30%</td>
            </tr>
            <tr>
              <td className="border p-3">Raffle, lottery, quiz or sales promotion prize</td>
              <td className="border p-3">20%</td>
              <td className="border p-3">40%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        These are the rates reported from the FBR withholding tax rate card for
        tax year 2027 (1 July 2026 to 30 June 2027). Rates can change in any
        budget, so compare them with the current FBR rate card before you act
        on them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Worked Examples
      </h2>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Prize amount</th>
              <th className="border p-3 text-left">Filer: tax and amount received</th>
              <th className="border p-3 text-left">Non-filer: tax and amount received</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Rs.100,000</td>
              <td className="border p-3">Rs.15,000 tax, you get Rs.85,000</td>
              <td className="border p-3">Rs.30,000 tax, you get Rs.70,000</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.750,000</td>
              <td className="border p-3">Rs.112,500 tax, you get Rs.637,500</td>
              <td className="border p-3">Rs.225,000 tax, you get Rs.525,000</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.1,500,000</td>
              <td className="border p-3">Rs.225,000 tax, you get Rs.1,275,000</td>
              <td className="border p-3">Rs.450,000 tax, you get Rs.1,050,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        The formula is simple: tax = prize amount x the rate. On a Rs.750,000
        prize a non-filer gives up Rs.112,500 more than a filer for the same
        bond.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        When Is the Tax Deducted?
      </h2>

      <p className="mb-4 text-gray-700">
        The tax is deducted when you encash the prize, not when the draw is
        held. It is taken from each prize amount before the payment is made, and
        the person paying checks your CNIC against the Active Taxpayer List to
        decide which rate applies. If you hold several winning bonds, the rate
        is applied to each prize.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Is It a Final Tax?
      </h2>

      <p className="mb-4 text-gray-700">
        Yes, tax on prize bond winnings under Section 156 is generally treated
        as a final tax. That means it settles the tax on that prize, and it is
        not adjusted against your other income or refunded. If you file a
        return, prize winnings and the tax deducted are usually shown in the
        final tax section, so ask your tax adviser how to report them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Why Filer Status Matters Before You Encash
      </h2>

      <p className="mb-4 text-gray-700">
        The difference is large on a big prize, as the Rs.750,000 example shows.
        If you are not on the list and you win a large prize, check the claim
        deadline for your bond and see whether you can join the list before you
        encash. Your status when the money is paid decides the rate. Read our
        guides on{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 underline">
          checking your ATL status
        </a>{" "}
        and{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 underline">
          becoming a filer
        </a>.
      </p>

      <div className="mt-8 p-6 bg-green-50 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-3">
          See How Else Filer Status Changes Your Tax
        </h3>
        <p className="mb-4 text-gray-700">
          Filer status also changes the tax you pay on bank profit, vehicle
          registration and property. Compare the rates in one place.
        </p>
        <a
          href="/filer-vs-non-filer-2026"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Read the Filer vs Non-Filer Guide
        </a>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <p className="font-semibold">
            What is the tax on prize bonds for a filer in Pakistan?
          </p>
          <p>
            For 2026-27 it is 15% of the prize for a person on the Active
            Taxpayer List.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            What is the tax on prize bonds for a non-filer?
          </p>
          <p>
            It is 30% of the prize, which is double the filer rate.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Can I claim the deducted tax back?
          </p>
          <p>
            Generally no. Tax on prize bond winnings is a final tax, so it is
            not refunded and it is not adjusted against other tax.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Is the tax on a crossword puzzle prize the same?
          </p>
          <p>
            Yes. A prize bond or crossword puzzle prize is taxed at 15% for
            filers and 30% for non-filers. Lottery, raffle, quiz and sales
            promotion prizes are taxed at 20% and 40%.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Do the rates change every year?
          </p>
          <p>
            They can. Rates are set in the Income Tax Ordinance and may be
            amended by each Finance Act, so check the current FBR rate card
            before you encash a large prize.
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
          <li><a href="/tax-on-bank-profit" className="text-green-600">Tax on Bank Profit</a></li>
          <li><a href="/tax-on-car-registration" className="text-green-600">Tax on Car Registration</a></li>
        </ul>
      </div>

    </div>
  );
}
