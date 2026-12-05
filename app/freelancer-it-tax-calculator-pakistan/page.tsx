import FreelancerCalculator from "./FreelancerCalculator";

export const metadata = {
  title: "Freelancer & IT Tax Calculator Pakistan 2026-27 | Export Rates and Slabs",
  description:
    "Estimate tax for freelancers and IT exporters in Pakistan for 2026-27: the 0.25% PSEB export rate, the 1% rate, the normal slabs for business individuals, worked examples and FAQs.",
};

const slabs = [
  ["Up to Rs 600,000", "0%", "Rs 0"],
  ["Rs 600,001 to Rs 1,200,000", "15%", "Rs 0"],
  ["Rs 1,200,001 to Rs 1,600,000", "20%", "Rs 90,000"],
  ["Rs 1,600,001 to Rs 3,200,000", "30%", "Rs 170,000"],
  ["Rs 3,200,001 to Rs 5,600,000", "40%", "Rs 650,000"],
  ["Above Rs 5,600,000", "45%", "Rs 1,610,000"],
];

const examples = [
  ["Rs 6,000,000 of export receipts", "0.25% (PSEB-registered)", "Rs 15,000"],
  ["Rs 6,000,000 of export receipts", "1%", "Rs 60,000"],
  ["Rs 1,000,000 taxable income", "Normal slabs", "Rs 60,000"],
  ["Rs 2,000,000 taxable income", "Normal slabs", "Rs 290,000"],
  ["Rs 4,000,000 taxable income", "Normal slabs", "Rs 970,000"],
];

const faqs = [
  [
    "Which regime applies to me?",
    "A freelancer who exports IT or IT-enabled services and is registered with PSEB pays the 0.25% rate on export receipts. Other exported services, or exports without PSEB registration, are reported at 1%. A freelancer who does not use the export rates is taxed on profit under the normal slabs. If you are not sure, ask a tax professional before you rely on this estimate.",
  ],
  [
    "Does filer status change these export rates?",
    "No. The 0.25% and 1% export rates are reported to be the same for filers and non-filers, and the slabs are the same too. Filer status changes other taxes, such as bank profit and property. Revenue from social media platforms is the exception and is reported at 5% for filers and 10% for non-filers.",
  ],
  [
    "Why are the normal slabs higher than the salaried slabs?",
    "Salaried individuals have their own, lower slabs. Freelancers who run a business or practice are non-salaried individuals, and the slabs for them rise to 45%. Our salaried slabs guide covers the other table.",
  ],
  [
    "Does the calculator include the surcharge?",
    "No. Non-salaried individuals and AOPs with taxable income above Rs 10 million may pay a surcharge of 10% of their income tax. The calculator shows a reminder above that level but does not add it.",
  ],
  [
    "Is this an exact tax figure?",
    "No. It is an estimate. Allowed expenses, minimum tax rules, withholding already deducted and your own circumstances can change the final amount, so confirm the figure with FBR or a tax professional.",
  ],
];

export default function Page() {
  return (
    <>
      <FreelancerCalculator />

      <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow text-gray-700">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          Tax Rates for Freelancers and IT Exporters, 2026-27
        </h2>

        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <strong>0.25%</strong> on export receipts of IT and IT-enabled
            services by PSEB-registered exporters (Section 154A).
          </li>
          <li>
            <strong>1%</strong> on other exported services, or exports without
            PSEB registration (Section 154A), as reported.
          </li>
          <li>
            <strong>5% for filers and 10% for non-filers</strong> on revenue from
            social media platforms (Section 154B), as reported.
          </li>
          <li>
            <strong>Normal slabs</strong> for business individuals, shown below,
            when you are taxed on profit.
          </li>
        </ul>

        <p className="mb-4">
          Our guide to{" "}
          <a href="/tax-on-freelancers-pakistan" className="text-green-700 font-semibold hover:underline">
            tax on freelancers in Pakistan
          </a>{" "}
          explains how these rates work and what to do with your foreign receipts.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Normal Slabs for Business Individuals
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Annual taxable income</th>
                <th className="p-3 border-b">Rate on that slab</th>
                <th className="p-3 border-b">Fixed tax</th>
              </tr>
            </thead>
            <tbody>
              {slabs.map((row) => (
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
          These slabs are for business individuals and associations of persons,
          not for salaried people, who have lower slabs (see the{" "}
          <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-700 font-semibold hover:underline">
            2026-27 salaried slabs guide
          </a>
          ). Rates are as reported for the Finance Act 2026 and can change in any
          budget, so compare them with the current FBR rate card.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          Examples
        </h2>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-left border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">Amount</th>
                <th className="p-3 border-b">Regime</th>
                <th className="p-3 border-b">Estimated tax per year</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((row) => (
                <tr key={row[0] + row[1]} className="border-b">
                  <td className="p-3">{row[0]}</td>
                  <td className="p-3">{row[1]}</td>
                  <td className="p-3">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mb-4 text-sm">
          The normal-slab examples are worked from the table above, for example Rs
          2,000,000 is Rs 170,000 plus 30% of the Rs 400,000 above Rs 1,600,000.
          The surcharge on income above Rs 10 million is not included.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-900">
          How to Use the Calculator
        </h2>

        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Choose the regime that matches how you earn.</li>
          <li>Enter your annual export receipts, or your taxable income for the normal slabs.</li>
          <li>Press Calculate Tax to see the rate and the estimated tax for the year.</li>
        </ol>

        <p className="mb-4">
          Filer status matters for other taxes. See{" "}
          <a href="/blog/filer-vs-non-filer" className="text-green-700 font-semibold hover:underline">
            filer vs non-filer
          </a>{" "}
          and{" "}
          <a href="/how-to-become-a-filer" className="text-green-700 font-semibold hover:underline">
            how to become a filer
          </a>
          . If you are also buying or selling property, use our{" "}
          <a href="/property-advance-tax-calculator-pakistan" className="text-green-700 font-semibold hover:underline">
            property advance tax calculator
          </a>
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
          not tax advice. Always confirm the latest rules with the Federal Board of
          Revenue (FBR) before making financial decisions.
        </p>
      </div>
    </>
  );
}
