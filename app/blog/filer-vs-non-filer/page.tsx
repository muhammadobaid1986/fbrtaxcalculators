export const metadata = {
  title: "Filer vs Non-Filer in Pakistan 2026-27: Tax Rates Compared",
  description:
    "Filer vs non-filer in Pakistan for 2026-27: property, bank profit, prize bond, vehicle and cash withdrawal tax rates side by side, with a Rs 10 million property example and how to become a filer.",
  alternates: {
    canonical: "https://fbrtaxcalculators.com/blog/filer-vs-non-filer",
  },
};

const rates = [
  ["Profit on bank deposits", "20%", "40%", "/tax-on-bank-profit"],
  ["Prize bond winnings (Section 156)", "15%", "30%", "/tax-on-prize-bonds-pakistan"],
  ["Property purchase, buyer (Section 236K)", "1.25%", "10.5% to 18.5% (by value)", "/property-advance-tax-calculator-pakistan"],
  ["Property sale, seller (Section 236C)", "2.75%", "11.5%", "/property-advance-tax-calculator-pakistan"],
  ["Cash withdrawal above Rs 50,000 a day (Section 231AB)", "0%", "0.8%", "/tax-on-remittances-pakistan"],
  ["Freelancer export income (Section 154A)", "0.25% if PSEB-registered, otherwise 1%", "0.25% if PSEB-registered, otherwise 1%", "/tax-on-freelancers-pakistan"],
  ["Vehicle registration or purchase (Section 231B), by engine size", "0.5% (up to 850cc) to 12% (above 3,000cc) of vehicle value", "1.5% to 36% of vehicle value (three times the filer rate)", "/tax-on-car-registration"],
];

const property = [
  ["Buyer, Section 236K", "Rs 125,000", "Rs 1,050,000", "Rs 925,000"],
  ["Seller, Section 236C", "Rs 275,000", "Rs 1,150,000", "Rs 875,000"],
];

const faqs = [
  [
    "How do I know if I am a filer?",
    "You are a filer if your name is on the FBR Active Taxpayer List (ATL). Filing a return is what gets you onto it. See our ATL status guide for how to check.",
  ],
  [
    "Can a non-filer become a filer?",
    "Yes. Registering on the FBR IRIS portal and filing your income tax return puts you on the Active Taxpayer List, after which the lower filer rates apply.",
  ],
  [
    "Does filer status change my salary tax?",
    "No. Salaried slab rates are the same for everyone. The difference is in withholding taxes on things like bank profit, prize bonds, property and cash withdrawals.",
  ],
  [
    "Do overseas Pakistanis get the filer rate on property?",
    "FBR allows overseas Pakistanis who hold a POC or NICOP and stay in Pakistan for less than 183 days in a year to pay the filer rate under Sections 236C and 236K, even if they are non-filers, after following the FBR process.",
  ],
  [
    "Do these rates change every year?",
    "They can. Each Finance Act may change withholding rates, so check the current FBR rate card before you act.",
  ],
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">
        Filer vs Non-Filer in Pakistan 2026-27: Tax Rates Compared
      </h1>

      <p className="mb-4 text-gray-700">
        In Pakistan a filer is a person whose name is on the FBR Active Taxpayer
        List (ATL), and a non-filer is anyone who is not. Your salary slab is the
        same either way, but most withholding taxes, including bank profit, prize
        bonds, property and cash withdrawals, cost a non-filer far more. This
        guide compares the rates for 2026-27 and shows how much the difference can
        be on a real transaction.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Filer vs Non-Filer Tax Rates, 2026-27
      </h2>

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
            {rates.map((row) => (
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
        Rates are as reported for the Finance Act 2026 and can change in any
        budget, so compare them with the current FBR rate card before you act.
        Vehicle registration tax is a percentage of the vehicle value and rises
        with engine size, so the table shows the lowest and highest rates; see the
        guide for the full table.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Example: Property Worth Rs 10 Million
      </h2>

      <p className="mb-4 text-gray-700">
        Property tax is charged as advance tax on the value of the transaction,
        paid by the buyer under Section 236K and the seller under Section 236C.
        On a Rs 10 million transaction the reported 2026-27 rates work out like
        this.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Who pays</th>
              <th className="p-3 border-b">Filer</th>
              <th className="p-3 border-b">Non-filer</th>
              <th className="p-3 border-b">Extra cost for non-filer</th>
            </tr>
          </thead>
          <tbody>
            {property.map((row) => (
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
        Calculated on the transaction value of Rs 10 million. The non-filer buyer
        rate is 10.5% up to Rs 50 million, then 14.5% (Rs 50 to 100 million) and
        18.5% above Rs 100 million. The non-filer seller rate is 11.5% under the
        FBR withholding rate card.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Why Filer Status Matters Beyond Rates
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>
          <strong>Cash withdrawals:</strong> only non-filers pay the 0.8% tax when
          they withdraw more than Rs 50,000 in a day. Read{" "}
          <a href="/tax-on-remittances-pakistan" className="text-green-600 font-semibold">
            how it affects money sent from abroad
          </a>
          .
        </li>
        <li>
          <strong>Bank profit:</strong> a non-filer pays 40% on profit instead of
          20%, so double.{" "}
          <a href="/tax-on-bank-profit" className="text-green-600 font-semibold">
            See the bank profit guide
          </a>
          .
        </li>
        <li>
          <strong>Prize bonds:</strong> winnings are taxed at 30% for non-filers
          against 15% for filers.{" "}
          <a href="/tax-on-prize-bonds-pakistan" className="text-green-600 font-semibold">
            See the prize bond guide
          </a>
          .
        </li>
        <li>
          <strong>Vehicles:</strong> registration and transfer cost three times as
          much for non-filers.{" "}
          <a href="/tax-on-car-registration" className="text-green-600 font-semibold">
            See the car registration guide
          </a>
          .
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How to Become a Filer
      </h2>

      <ol className="list-decimal pl-6 space-y-2 mb-4 text-gray-700">
        <li>Register on the FBR IRIS portal and get your NTN.</li>
        <li>Complete your profile and declare your income and assets.</li>
        <li>File your annual income tax return.</li>
        <li>Check that your name appears on the Active Taxpayer List.</li>
      </ol>

      <p className="mb-4 text-gray-700">
        Step-by-step help is in our guides on{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 font-semibold">
          how to become a filer
        </a>{" "}
        and{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 font-semibold">
          how to check your ATL status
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

      <div className="mt-10 border-t pt-6 text-gray-700">
        <p className="mb-3">
          For all the main rates on one page, see{" "}
          <a href="/blog/fbr-tax-rates-2026-explained" className="text-green-600 font-semibold">
            FBR tax rates 2026-27 at a glance
          </a>
          . To see how salary tax is calculated, read{" "}
          <a href="/blog/how-to-calculate-income-tax" className="text-green-600 font-semibold">
            how to calculate income tax
          </a>{" "}
          or use our{" "}
          <a href="/" className="text-green-600 font-semibold">
            Income Tax Calculator
          </a>
          .
        </p>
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
