import CapitalGainCalculator from "./CapitalGainCalculator";

export const metadata = {
  title: "Capital Gain Tax Calculator Pakistan 2026-27 | Property CGT Section 37(1A)",
  description:
    "Capital gain tax on property in Pakistan for 2026-27: the flat 15% rate for filers on property acquired from 1 July 2024, non-filer rules, older holding-period rates, a worked example and FAQs.",
};

const rates = [
  [
    "Acquired on or after 1 July 2024",
    "15% flat on the gain, whatever the holding period",
    "Normal slab rates with a 15% minimum",
  ],
  [
    "Acquired before 1 July 2024",
    "Starts at 15% in the first year and falls with the holding period, reaching nil after about six years. The table differs for plots, constructed property and flats",
    "Not less than 15% (reported)",
  ],
];

const faqs = [
  [
    "What is the capital gain tax rate on property in Pakistan for 2026-27?",
    "For property acquired on or after 1 July 2024, a filer pays a flat 15% of the gain, whatever the holding period. Non-filers are reported to pay normal slab rates with a 15% minimum.",
  ],
  [
    "Does the holding period still matter?",
    "Only for property acquired before 1 July 2024. For those, the rate starts at 15% in the first year and falls year by year to nil after about six years. For later purchases the 15% rate does not change with time.",
  ],
  [
    "How is the gain worked out?",
    "The gain is the sale price minus the cost of the property. Enter the purchase cost in the calculator, including any costs the law allows you to add. If you are unsure which costs count, ask a tax professional.",
  ],
  [
    "Is this the same as the 236C tax I pay when I sell?",
    "No. Section 236C is advance tax charged on the sale value when the property is transferred, 2.75% for filers. Capital gain tax is charged on the profit. How the two are adjusted against each other depends on your situation, so check with a tax professional. Our property calculator shows the 236C figure.",
  ],
  [
    "Does the calculator cover shares or other assets?",
    "No. It covers capital gain on immovable property only. Shares and other securities have their own rates.",
  ],
  [
    "Why does the calculator say at least or at most?",
    "Where the law gives one flat rate, the calculator gives an exact estimate. For non-filers the actual rate depends on slab rates, and for older property it depends on the holding period and the type of property, so the calculator shows a limit instead of a false exact figure.",
  ],
];

export default function Page() {
  return (
    <div className="bg-gradient-to-br from-green-900 via-emerald-900 to-green-950 pt-10 pb-16 px-4 rounded-3xl">
      <CapitalGainCalculator />

      <div className="max-w-4xl mx-auto mt-12 bg-white p-8 rounded-2xl shadow text-gray-700">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          Capital Gain Tax on Property, 2026-27
        </h2>

        <p className="mb-4">
          Capital gain tax is charged under Section 37(1A) on the profit you make
          when you sell immovable property in Pakistan. The rate depends on when
          you acquired the property and whether you are on the Active Taxpayer
          List (ATL) when you sell.
        </p>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Property acquired</th>
                <th className="p-3 border-b">Filer</th>
                <th className="p-3 border-b">Non-filer</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((row) => (
                <tr key={row[0]} className="border-b">
                  <td className="p-3">{row[0]}</td>
                  <td className="p-3">{row[1]}</td>
                  <td className="p-3">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-4 text-sm">
          Rates are as reported for the Finance Act 2026 and can change in any
          budget, so compare them with the current FBR rate card. The calculator
          gives an exact 15% estimate for filers on property acquired from 1 July
          2024, and a minimum or maximum in the other cases.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Example
        </h2>

        <p className="mb-4">
          A filer sells a house for Rs 15,000,000. The purchase cost was Rs
          10,000,000, and the house was bought after 1 July 2024. The gain is Rs
          5,000,000, and capital gain tax at 15% is Rs 750,000. If the sale price
          is lower than the cost, there is no gain and no capital gain tax.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          How to Use the Calculator
        </h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Enter the sale value and the purchase cost.</li>
          <li>Choose whether the property was acquired on or after 1 July 2024.</li>
          <li>Choose Filer or Non-Filer, then press Calculate CGT.</li>
        </ol>

        <p className="mb-4">
          Check your status first with our{" "}
          <a href="/atl-status-check-pakistan" className="text-green-700 font-semibold hover:underline">
            ATL status guide
          </a>
          . To see the advance tax charged on the sale itself, use the{" "}
          <a href="/property-advance-tax-calculator-pakistan" className="text-green-700 font-semibold hover:underline">
            property advance tax calculator
          </a>
          , and see{" "}
          <a href="/blog/filer-vs-non-filer" className="text-green-700 font-semibold hover:underline">
            filer vs non-filer
          </a>{" "}
          for other taxes that depend on your status.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq[0]}>
              <h3 className="text-lg font-semibold mb-1 text-gray-900">{faq[0]}</h3>
              <p>{faq[1]}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-sm mt-8">
          Last updated December 2026. Rates are as reported for the Finance Act
          2026 and may change. This calculator and page are general information,
          not tax or legal advice. Always confirm the latest rules with the Federal
          Board of Revenue (FBR) before making financial decisions.
        </p>
      </div>
    </div>
  );
}
