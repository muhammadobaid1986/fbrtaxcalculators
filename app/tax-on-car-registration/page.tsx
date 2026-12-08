export const metadata = {
  title: "Tax on Car Registration in Pakistan (2026-27): Advance Tax by Engine Size",
  description:
    "Advance income tax on car registration in Pakistan for 2026-27 under Section 231B: filer and non-filer rates by engine capacity, transfer tax, worked examples and how filer status changes what you pay.",
};

const transfer = [
  ["Up to 850cc", "Nil", "Nil"],
  ["851cc to 1000cc", "Rs.5,000", "Rs.15,000"],
  ["1001cc to 1300cc", "Rs.7,500", "Rs.22,500"],
  ["1301cc to 1600cc", "Rs.12,500", "Rs.37,500"],
  ["1601cc to 1800cc", "Rs.18,750", "Rs.56,250"],
  ["1801cc to 2000cc", "Rs.25,000", "Rs.75,000"],
  ["2001cc to 2500cc", "Rs.37,500", "Rs.112,500"],
  ["2501cc to 3000cc", "Rs.50,000", "Rs.150,000"],
  ["Above 3000cc", "Rs.62,500", "Rs.187,500"],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-4xl font-bold mb-6">
        Tax on Car Registration in Pakistan (2026-27): Advance Tax by Engine Size
      </h1>

      <p className="mb-4 text-gray-700">
        When you register a new car in Pakistan, you pay an advance income tax
        under Section 231B of the Income Tax Ordinance 2001. It is charged as a
        percentage of the value of the vehicle, and the percentage depends on
        the engine capacity. A non-filer pays three times the filer rate in
        every engine band. This guide lists the rates for 2026-27, shows three
        worked examples, gives the tax on transfer and explains what else you
        pay at registration.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Advance Tax Rates on Car Registration, 2026-27
      </h2>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Engine capacity</th>
              <th className="border p-3 text-left">Filer (on ATL)</th>
              <th className="border p-3 text-left">Non-filer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Up to 850cc</td>
              <td className="border p-3">0.5%</td>
              <td className="border p-3">1.5%</td>
            </tr>
            <tr>
              <td className="border p-3">851cc to 1000cc</td>
              <td className="border p-3">1%</td>
              <td className="border p-3">3%</td>
            </tr>
            <tr>
              <td className="border p-3">1001cc to 1300cc</td>
              <td className="border p-3">1.5%</td>
              <td className="border p-3">4.5%</td>
            </tr>
            <tr>
              <td className="border p-3">1301cc to 1600cc</td>
              <td className="border p-3">2%</td>
              <td className="border p-3">6%</td>
            </tr>
            <tr>
              <td className="border p-3">1601cc to 1800cc</td>
              <td className="border p-3">3%</td>
              <td className="border p-3">9%</td>
            </tr>
            <tr>
              <td className="border p-3">1801cc to 2000cc</td>
              <td className="border p-3">5%</td>
              <td className="border p-3">15%</td>
            </tr>
            <tr>
              <td className="border p-3">2001cc to 2500cc</td>
              <td className="border p-3">7%</td>
              <td className="border p-3">21%</td>
            </tr>
            <tr>
              <td className="border p-3">2501cc to 3000cc</td>
              <td className="border p-3">9%</td>
              <td className="border p-3">27%</td>
            </tr>
            <tr>
              <td className="border p-3">Above 3000cc</td>
              <td className="border p-3">12%</td>
              <td className="border p-3">36%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        These are the rates reported from the FBR withholding tax rate card for
        tax year 2027 (1 July 2026 to 30 June 2027) under the Finance Act 2026.
        Rates can change in any budget, so compare them with the current FBR
        rate card before you buy.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Three Worked Examples
      </h2>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Car</th>
              <th className="border p-3 text-left">Filer pays</th>
              <th className="border p-3 text-left">Non-filer pays</th>
              <th className="border p-3 text-left">Extra for non-filer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">1000cc car valued at Rs.2,500,000</td>
              <td className="border p-3">1% = Rs.25,000</td>
              <td className="border p-3">3% = Rs.75,000</td>
              <td className="border p-3">Rs.50,000</td>
            </tr>
            <tr>
              <td className="border p-3">1500cc car valued at Rs.3,500,000</td>
              <td className="border p-3">2% = Rs.70,000</td>
              <td className="border p-3">6% = Rs.210,000</td>
              <td className="border p-3">Rs.140,000</td>
            </tr>
            <tr>
              <td className="border p-3">2000cc car valued at Rs.8,000,000</td>
              <td className="border p-3">5% = Rs.400,000</td>
              <td className="border p-3">15% = Rs.1,200,000</td>
              <td className="border p-3">Rs.800,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700">
        The same engine size is taxed at a fixed percentage, so the more
        expensive the car, the bigger the gap between a filer and a non-filer
        in rupees.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        When the Tax Is Collected and on What Value
      </h2>

      <p className="mb-4 text-gray-700">
        The tax is charged under Sections 231B(1) and 231B(3) of the Income Tax
        Ordinance at the time a vehicle is registered or purchased. At
        registration, the excise and taxation office collects it. The percentage
        is applied to the value of the vehicle, and your invoice, sale letter or
        registration papers show how the amount was worked out, so keep a copy.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Does Filer Status at the Time of Registration Matter?
      </h2>

      <p className="mb-4 text-gray-700">
        Yes. The rate is decided by whether your name is on the Active Taxpayer
        List when the tax is collected. If you plan to buy a car, check your
        status first and join the list before the purchase, because becoming a
        filer after the tax has been collected generally does not change the
        amount already paid. See our guides on{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 underline">
          checking your ATL status
        </a>{" "}
        and{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 underline">
          becoming a filer
        </a>.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Tax When You Transfer a Car (Section 231B(2))
      </h2>

      <p className="mb-4 text-gray-700">
        When ownership or registration of a car is transferred, Section 231B(2)
        charges a fixed amount that depends on engine capacity. For a non-filer
        the amount is three times the filer amount.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full border border-gray-200 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Engine capacity</th>
              <th className="border p-3 text-left">Filer (on ATL)</th>
              <th className="border p-3 text-left">Non-filer</th>
            </tr>
          </thead>
          <tbody>
            {transfer.map((row) => (
              <tr key={row[0]}>
                <td className="border p-3">{row[0]}</td>
                <td className="border p-3">{row[1]}</td>
                <td className="border p-3">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700 text-sm">
        These amounts are as reported from the FBR rate card for tax year 2027.
        The card also lists other fixed amounts for some vehicle cases, so check
        the official card for your exact situation.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What Else You Pay Besides Advance Tax
      </h2>

      <p className="mb-4 text-gray-700">
        Advance income tax is only one part of the cost. At registration you
        also pay the provincial registration fee, and every year you pay token
        tax. Both vary by province and by engine size, and some provinces add
        other charges. Ask the excise office or check its website for the
        current schedule. When you later sell or transfer the car, the transfer
        tax in the table above also applies.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Can the Advance Tax Be Adjusted?
      </h2>

      <p className="mb-4 text-gray-700">
        Advance tax under Section 231B is generally adjustable, which means it
        can be counted against your income tax liability when you file your
        annual return. Keep the registration receipt and the tax payment proof
        so that you or your tax adviser can claim it.
      </p>

      <div className="mt-8 p-6 bg-green-50 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-3">
          Check Your Filer Status First
        </h3>
        <p className="mb-4 text-gray-700">
          Before you pay for a car, confirm whether you are on the Active
          Taxpayer List and see how much the status could save you.
        </p>
        <a
          href="/blog/filer-vs-non-filer"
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
            How much advance tax do I pay on a 1300cc car?
          </p>
          <p>
            A 1300cc car falls in the 1001cc to 1300cc band, so a filer pays
            1.5% of the value and a non-filer pays 4.5%. On a car valued at
            Rs.4,000,000 that is Rs.60,000 for a filer and Rs.180,000 for a
            non-filer.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Why do non-filers pay three times as much?
          </p>
          <p>
            For most withholding taxes a non-filer pays double the filer rate.
            Vehicle registration is an exception where the law raises the
            non-filer rate to three times.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            How much tax is charged when a car is transferred?
          </p>
          <p>
            Section 231B(2) charges a fixed amount by engine size. A filer pays
            nothing up to 850cc and up to Rs.62,500 above 3000cc. A non-filer
            pays three times as much, up to Rs.187,500. See the table above.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Is token tax included in the advance tax?
          </p>
          <p>
            No. Token tax and the registration fee are provincial charges that
            you pay separately.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Can I become a filer after buying and get the difference back?
          </p>
          <p>
            Generally no. The rate depends on your status when the tax is
            collected. The advance tax you paid can usually be adjusted in your
            return, but that does not turn a non-filer payment into a filer
            payment.
          </p>
        </div>

        <div>
          <p className="font-semibold">
            Do the rates change every year?
          </p>
          <p>
            They can. Rates are set in the First Schedule of the Income Tax
            Ordinance and may be amended by each Finance Act, so check the
            current FBR rate card before a purchase.
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-500">
        Last updated December 2026. Rates are as reported for the Finance Act
        2026 and may change. This guide is general information, not tax advice.
        Always confirm the latest rates with the Federal Board of Revenue (FBR)
        before making financial decisions.
      </p>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Related Guides
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li><a href="/blog/filer-vs-non-filer" className="text-green-600">Filer vs Non-Filer in Pakistan</a></li>
          <li><a href="/how-to-become-a-filer" className="text-green-600">How to Become a Filer</a></li>
          <li><a href="/atl-status-check-pakistan" className="text-green-600">How to Check ATL Status</a></li>
          <li><a href="/tax-on-bank-profit" className="text-green-600">Tax on Bank Profit</a></li>
          <li><a href="/withholding-tax-calculator" className="text-green-600">Withholding Tax Calculator</a></li>
        </ul>
      </div>

    </div>
  );
}
