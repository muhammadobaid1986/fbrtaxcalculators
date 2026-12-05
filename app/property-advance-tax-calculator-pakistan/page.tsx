import PropertyAdvanceCalculator from "./PropertyAdvanceCalculator";
import Link from "next/link";

export const metadata = {
  title: "Property Advance Tax Calculator Pakistan 2026-2027 | 236C & 236K Rates",
  description:
    "Calculate property advance tax in Pakistan for 2026-2027 under Section 236C (seller) and 236K (buyer), with filer and non-filer rates, a Rs 10 million example and overseas Pakistani rules.",
};

const rates = [
  ["Buyer, Section 236K", "1.25% flat", "10.5% up to Rs 50 million, 14.5% from Rs 50 to 100 million, 18.5% above Rs 100 million"],
  ["Seller, Section 236C", "2.75% flat", "About 11.5% (sources differ, see note below)"],
];

const changes = [
  ["Buyer, Section 236K", "1.5% / 2% / 2.5% by value", "1.25% flat"],
  ["Seller, Section 236C", "4.5% / 5% / 5.5% by value", "2.75% flat"],
];

const example = [
  ["Buyer, Section 236K", "Rs 125,000", "Rs 1,050,000"],
  ["Seller, Section 236C", "Rs 275,000", "about Rs 1,150,000"],
];

const faqs = [
  [
    "Who pays 236K and who pays 236C?",
    "Section 236K is advance tax paid by the buyer when property is registered or transferred. Section 236C is advance tax paid by the seller on the sale or transfer. The two are separate, so a transaction usually carries both.",
  ],
  [
    "Is the tax charged on the price or on the FBR value?",
    "Advance tax is generally charged on the higher of the price in the deed and the value FBR assigns to the property. Enter the higher figure in the calculator, and check the current FBR valuation for your area.",
  ],
  [
    "What is the late filer rate?",
    "The Finance Act 2026 is reported to have abolished the separate late filer category on property. A person who files late and is on the Active Taxpayer List at the time of the transaction pays the filer rate. Check your status before you register the property.",
  ],
  [
    "Do overseas Pakistanis get the filer rate?",
    "FBR allows overseas Pakistanis who hold a POC or NICOP and stay in Pakistan for less than 183 days in a year to pay the filer rate even if they are not on the Active Taxpayer List. The request goes through the FBR portal and needs the Commissioner’s approval, so arrange it before the transaction, not at the transfer desk.",
  ],
  [
    "Why does the calculator give an approximate figure for non-filer sellers?",
    "Sources describe the non-filer seller rate as about 11% to 11.5%, and some describe it as tiered by value. The calculator uses 11.5%. Confirm the exact figure with the current FBR notice or a tax professional before you rely on it.",
  ],
];

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-green-950 pt-10 pb-16 px-4 rounded-3xl">

      <PropertyAdvanceCalculator />

      <div className="max-w-4xl mx-auto mt-16 bg-white p-8 rounded-2xl shadow text-gray-700">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          Property Advance Tax Rates 2026-27
        </h2>

        <p className="mb-4">
          Buying and selling property in Pakistan attracts advance income tax under
          two sections. Section 236K applies to the buyer and Section 236C applies
          to the seller. From 1 July 2026 both are flat rates for filers, while
          non-filers pay much more.
        </p>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Who pays</th>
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
          budget, so compare them with the current FBR notice before you act. For
          non-filer buyers the calculator picks the band from the value you enter
          and applies that rate to the whole amount.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          What Changed for Filers From 2025-26
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Who pays</th>
                <th className="p-3 border-b">2025-26 (filer)</th>
                <th className="p-3 border-b">2026-27 (filer)</th>
              </tr>
            </thead>
            <tbody>
              {changes.map((row) => (
                <tr key={row[0]} className="border-b">
                  <td className="p-3">{row[0]}</td>
                  <td className="p-3">{row[1]}</td>
                  <td className="p-3">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Example: Property Worth Rs 10 Million
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Who pays</th>
                <th className="p-3 border-b">Filer</th>
                <th className="p-3 border-b">Non-filer</th>
              </tr>
            </thead>
            <tbody>
              {example.map((row) => (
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
          On a Rs 10 million transaction a non-filer buyer pays Rs 925,000 more than
          a filer, and a non-filer seller pays about Rs 875,000 more. The seller
          figure is approximate because sources differ on the non-filer seller rate.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          How to Use the Calculator
        </h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Enter the property value in rupees. Use the higher of the price in the deed and the FBR value.</li>
          <li>Choose Property Purchase (236K) for the buyer or Property Sale (236C) for the seller.</li>
          <li>Choose Filer or Non-Filer, then press Calculate Tax to see the rate and the amount.</li>
        </ol>

        <p className="mb-4">
          Check your status first, because the filer rate applies only if you are
          on the Active Taxpayer List when the transaction is executed. Use our{" "}
          <Link href="/atl-status-check-pakistan" className="text-green-700 font-semibold hover:underline">
            ATL status guide
          </Link>
          , and if you are not listed, read{" "}
          <Link href="/how-to-become-a-filer" className="text-green-700 font-semibold hover:underline">
            how to become a filer
          </Link>
          . For other taxes that depend on filer status, see the{" "}
          <Link href="/blog/filer-vs-non-filer" className="text-green-700 font-semibold hover:underline">
            filer vs non-filer comparison
          </Link>
          .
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

      <div className="max-w-4xl mx-auto mt-16 px-4">
        <div className="bg-gradient-to-r from-green-800 to-emerald-700 p-8 rounded-3xl text-center shadow-lg">

          <h3 className="text-2xl font-bold text-white mb-4">
            ✅ Reduce Your Property Tax Today
          </h3>

          <p className="text-green-100 mb-6">
            Become an Active Filer to avoid high non‑filer advance tax rates under Sections 236C & 236K.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">

            <Link
              href="/freelancer-it-tax-calculator-pakistan"
              className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              💻 Check Freelancer Tax
            </Link>

            <Link
              href="/"
              className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              💰 Use Income Tax Calculator
            </Link>

          </div>

        </div>
      </div>

    </div>
  );
}
