export const metadata = {
  title: "Tax on Foreign Remittances in Pakistan (2026-27): What Is Taxed and What Is Not",
  description:
    "Is there tax on foreign remittances in Pakistan in 2026-27? Family remittances are not taxed on receipt, but non-filers pay 0.8% on cash withdrawals above Rs 50,000 a day. Rates for freelancers and creators, with examples.",
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Tax on Foreign Remittances in Pakistan (2026-27): What Is Taxed and What Is Not
      </h1>

      <p className="mb-4 text-gray-700">
        Pakistan does not tax money simply because it comes from abroad. Whether
        tax applies depends on what the money is and what you do with it. For
        2026-27, family money sent home through banking channels is generally
        not taxed when you receive it. Freelance and social media income have
        their own rates, and non-filers pay an extra 0.8% tax if they withdraw
        more than Rs 50,000 in cash in a day. This guide explains each case.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What Is Taxed and What Is Not, 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Money from abroad</th>
              <th className="border p-3 text-left">Filer</th>
              <th className="border p-3 text-left">Non-filer</th>
              <th className="border p-3 text-left">Section</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Family or home remittance received through a bank</td>
              <td className="border p-3">No tax on receipt</td>
              <td className="border p-3">No tax on receipt</td>
              <td className="border p-3">None</td>
            </tr>
            <tr>
              <td className="border p-3">IT services exported by a PSEB-registered freelancer</td>
              <td className="border p-3">0.25%</td>
              <td className="border p-3">0.25%</td>
              <td className="border p-3">154A</td>
            </tr>
            <tr>
              <td className="border p-3">Other exported services or no PSEB registration</td>
              <td className="border p-3">1%</td>
              <td className="border p-3">1%</td>
              <td className="border p-3">154A</td>
            </tr>
            <tr>
              <td className="border p-3">Revenue from social media platforms</td>
              <td className="border p-3">5% (reported)</td>
              <td className="border p-3">10% (reported)</td>
              <td className="border p-3">154B</td>
            </tr>
            <tr>
              <td className="border p-3">Cash withdrawal above Rs 50,000 in a day</td>
              <td className="border p-3">0%</td>
              <td className="border p-3">0.8%</td>
              <td className="border p-3">231AB</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        These are the rates reported from the FBR withholding tax rate card for
        2026-27 and the Finance Act 2026. Rates can change in any budget, so
        compare them with the current FBR rate card before you act on them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Family Remittances: Why They Are Not Taxed
      </h2>

      <p className="mb-4 text-gray-700">
        FBR&apos;s withholding tax rate card for 2026-27 has no row for ordinary
        home remittances, so the bank credits the full amount to your account.
        Pakistan also does not tax the sender for sending family support home.
        Keep the remittance advice or bank credit record, because it shows where
        the money came from if anyone ever asks.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        The Rs 5 Million Rule for Unexplained Income
      </h2>

      <p className="mb-4 text-gray-700">
        Section 111(4) of the Income Tax Ordinance is reported to cover up to
        Rs 5 million of foreign remittances in a tax year (1 July to 30 June),
        so that this amount is not added to your income as unexplained income,
        as long as the money came in through proper banking channels and you
        can document it. If you regularly receive more than this, or your
        receipts do not match your declared income, speak to a tax adviser.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        The 0.8% Cash Withdrawal Tax for Non-Filers
      </h2>

      <p className="mb-4 text-gray-700">
        Under Section 231AB, banks deduct an advance tax of 0.8% from a
        non-filer when the total cash withdrawn in a day goes above Rs 50,000.
        It applies even when the money in the account came from abroad. A person
        on the Active Taxpayer List does not pay it at all. The tax is
        reported to be adjustable against your income tax if you later file a
        return.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Cash withdrawn in one day</th>
              <th className="border p-3 text-left">Filer pays</th>
              <th className="border p-3 text-left">Non-filer pays</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Rs.50,000</td>
              <td className="border p-3">Rs.0</td>
              <td className="border p-3">Rs.0 (does not exceed the limit)</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.100,000</td>
              <td className="border p-3">Rs.0</td>
              <td className="border p-3">Rs.800</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.300,000</td>
              <td className="border p-3">Rs.0</td>
              <td className="border p-3">Rs.2,400</td>
            </tr>
            <tr>
              <td className="border p-3">Rs.500,000</td>
              <td className="border p-3">Rs.0</td>
              <td className="border p-3">Rs.4,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        Once the day&apos;s total passes Rs 50,000 the 0.8% is charged on the whole
        amount, not only on the part above Rs 50,000. Some sources say the
        total is counted across all your banks for the day, so splitting a
        withdrawal between banks may not avoid the tax.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How to Avoid Paying the Extra Tax
      </h2>

      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
        <li>Become a filer and get your name on the Active Taxpayer List. See{" "}
          <a href="/how-to-become-a-filer" className="text-green-600 underline">
            how to become a filer
          </a>.
        </li>
        <li>Check your status first with our{" "}
          <a href="/atl-status-check-pakistan" className="text-green-600 underline">
            ATL status guide
          </a>.
        </li>
        <li>Receive money only through banks or licensed exchange companies and keep the records.</li>
        <li>Use bank transfers, cheques or digital payments instead of large cash withdrawals.</li>
        <li>If you earn from freelancing, register with PSEB and file your return. See{" "}
          <a href="/tax-on-freelancers-pakistan" className="text-green-600 underline">
            tax on freelancers
          </a>.
        </li>
      </ul>

      <div className="mt-8 p-6 bg-green-50 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-3">
          See What Else Filer Status Changes
        </h3>
        <p className="mb-4 text-gray-700">
          Filer status affects bank profit, vehicle registration, prize bonds
          and cash withdrawals. Compare the rates in one place.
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
            Is there tax on money sent from abroad to my family in Pakistan?
          </p>
          <p>
            Family remittances received through banking channels are generally
            not taxed on receipt, whether you are a filer or a non-filer.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Why was tax deducted when I withdrew the money?
          </p>
          <p>
            If you are a non-filer and withdrew more than Rs 50,000 in cash in
            one day, the bank deducts 0.8% under Section 231AB, whatever the
            source of the money.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Can I get the 0.8% back?
          </p>
          <p>
            It is reported to be adjustable against your income tax if you file
            a return. The simplest long-term fix is to join the Active
            Taxpayer List so it is not deducted at all.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Do overseas Pakistanis pay tax on money they send home?
          </p>
          <p>
            Pakistan does not tax the sender for sending money home. A
            non-resident&apos;s own foreign income is generally outside
            Pakistan&apos;s tax, but your residency status matters, so ask an
            adviser if you are unsure.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Do these rates change every year?
          </p>
          <p>
            They can. Each Finance Act may change the rates, so check the
            current FBR rate card.
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-500">
        Last updated December 2026. Rates are as reported for the Finance Act
        2026 and may change. This guide is general information, not tax advice.
        Always confirm the latest rules with the Federal Board of Revenue (FBR)
        before making financial decisions.
      </p>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Related Guides
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li><a href="/tax-on-freelancers-pakistan" className="text-green-600">Tax on Freelancers</a></li>
          <li><a href="/filer-vs-non-filer-2026" className="text-green-600">Filer vs Non-Filer in Pakistan</a></li>
          <li><a href="/how-to-become-a-filer" className="text-green-600">How to Become a Filer</a></li>
          <li><a href="/atl-status-check-pakistan" className="text-green-600">How to Check ATL Status</a></li>
          <li><a href="/tax-on-bank-profit" className="text-green-600">Tax on Bank Profit</a></li>
        </ul>
      </div>

    </div>
  );
}
