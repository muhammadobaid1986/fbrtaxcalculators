export const metadata = {
  title: "How to Become a Filer in Pakistan: Register, File and Get on the ATL",
  description:
    "How to become a filer in Pakistan step by step: register on FBR IRIS, file your income tax return, appear on the Active Taxpayer List and check your status, with what you save once you are a filer.",
};

const steps = [
  [
    "Register on FBR IRIS",
    "Go to iris.fbr.gov.pk and register as an unregistered individual using your CNIC, mobile number and email address. After you verify them you get a login and an NTN.",
  ],
  [
    "Complete your profile",
    "Add your address, contact details and source of income, so the return you file later matches your records.",
  ],
  [
    "File your income tax return",
    "File the return for the tax year on IRIS, even if your salary is below the tax-free limit. Filing, not paying tax, is what puts you on the Active Taxpayer List. Our IRIS filing guide covers the steps, the documents and the deadline.",
  ],
  [
    "Wait for the ATL to update",
    "FBR adds taxpayers to the Active Taxpayer List after their return is processed, and this can take some time. Check the current FBR notice instead of relying on a fixed number of days.",
  ],
  [
    "Check that you are listed",
    "Search for your CNIC on the ATL. Our ATL status guide shows how.",
  ],
];

const savings = [
  ["Profit on bank deposits", "20%", "40%"],
  ["Prize bond winnings", "15%", "30%"],
  ["Cash withdrawal above Rs 50,000 a day", "0%", "0.8%"],
];

const faqs = [
  [
    "Do I have to pay tax to become a filer?",
    "No. A filer is someone on the Active Taxpayer List, which you reach by filing a return. If your income is below the tax-free limit, you may owe nothing but can still file.",
  ],
  [
    "How long does it take to appear on the ATL?",
    "It depends on how quickly FBR processes your return and updates the list, so there is no fixed number of days. Check the current FBR notice.",
  ],
  [
    "Can a non-filer become a filer at any time?",
    "Yes. By registering on IRIS and filing a return you can move onto the Active Taxpayer List.",
  ],
  [
    "Do I need to file again every year?",
    "Yes. Staying on the Active Taxpayer List means filing your return each year, so a missed deadline can put you back among non-filers.",
  ],
  [
    "Is becoming a filer compulsory?",
    "Anyone whose taxable income is above the limit, or who has business, rental or other taxable income, should file under the Income Tax Ordinance. Others file to get the lower filer rates.",
  ],
];

export default function Page() {
  return (
    <div className="bg-white p-8 rounded-xl shadow mt-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        How to Become a Filer in Pakistan
      </h1>

      <p className="mb-4 text-gray-700">
        You become a filer in Pakistan by registering on the FBR IRIS portal,
        filing your income tax return and getting your name onto the Active
        Taxpayer List (ATL). You do not need to owe any tax to do this. This guide
        gives the five steps in order and shows what you save once you are a filer.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What You Save as a Filer
      </h2>

      <p className="mb-4 text-gray-700">
        Salary slabs are the same for everyone, but several withholding taxes cost
        a non-filer much more. Here are three common ones for 2026-27.
      </p>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-left border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border-b">Tax</th>
              <th className="p-3 border-b">Filer</th>
              <th className="p-3 border-b">Non-filer</th>
            </tr>
          </thead>
          <tbody>
            {savings.map((row) => (
              <tr key={row[0]} className="border-b">
                <td className="p-3">{row[0]}</td>
                <td className="p-3">{row[1]}</td>
                <td className="p-3">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-4 text-gray-700 text-sm">
        Property and vehicle taxes also depend on filer status. See the{" "}
        <a href="/blog/filer-vs-non-filer" className="text-green-600 font-semibold hover:underline">
          full filer vs non-filer comparison
        </a>
        . Rates are as reported for the Finance Act 2026 and can change in any
        budget, so check the current FBR rate card.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Steps to Become a Filer
      </h2>

      <ol className="list-decimal pl-6 space-y-3 mb-4 text-gray-700">
        {steps.map((s) => (
          <li key={s[0]}>
            <strong>{s[0]}.</strong> {s[1]}
          </li>
        ))}
      </ol>

      <p className="mb-4 text-gray-700">
        More detail on each step:{" "}
        <a href="/how-to-register-on-fbr-iris" className="text-green-600 font-semibold hover:underline">
          how to register on FBR IRIS
        </a>
        ,{" "}
        <a href="/blog/how-to-file-tax-return-online" className="text-green-600 font-semibold hover:underline">
          how to file your return online
        </a>{" "}
        and{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 font-semibold hover:underline">
          how to check your ATL status
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What to Keep Ready
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>CNIC, and the mobile number and email you will use on IRIS</li>
        <li>Salary certificate or other proof of income, if you have any</li>
        <li>Bank account details and statements</li>
        <li>Details of assets such as property, vehicles and savings</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Common Mistakes to Avoid
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>Registering with a mobile number or email you cannot access later</li>
        <li>Filing after the deadline, which delays your place on the ATL</li>
        <li>Leaving out income or assets that you are required to declare</li>
        <li>Not checking the ATL after filing</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4 text-gray-700">
        {faqs.map((faq) => (
          <div key={faq[0]}>
            <h3 className="font-semibold mb-1">{faq[0]}</h3>
            <p>{faq[1]}</p>
          </div>
        ))}
      </div>

      <p className="text-gray-500 text-sm mt-8">
        Last updated December 2026. Rules, rates and the IRIS portal can change.
        This guide is general information, not tax advice. Always confirm the latest
        rules with the Federal Board of Revenue (FBR) before making financial
        decisions.
      </p>
    </div>
  );
}
