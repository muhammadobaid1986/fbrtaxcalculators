export const metadata = {
  title: "How to File Income Tax Return Online in Pakistan: IRIS Step by Step Guide",
  description:
    "How to file your income tax return online in Pakistan on the FBR IRIS portal: who must file, documents to keep ready, step-by-step filing, the Tax Year 2026 deadline and what to do if you missed it.",
};

const steps = [
  [
    "Register on IRIS",
    "Go to iris.fbr.gov.pk and choose registration for an unregistered individual. Verify your mobile number and email address, then complete the registration to get your login and your NTN.",
  ],
  [
    "Log in and open the return",
    "Log in, open the income tax return section under the Declaration menu and select the tax year you are filing for.",
  ],
  [
    "Choose the right form",
    "Salaried individuals whose income comes mainly from employment can use the salaried form (reported as Form 114(I)). If you also have business or other income, the system may ask for a different form.",
  ],
  [
    "Declare income, tax paid and assets",
    "Enter your salary and any other income, the tax your employer already deducted, and your assets and liabilities. Use your salary certificate and bank statements so the figures match.",
  ],
  [
    "Check the tax calculation",
    "IRIS works out your tax. Compare it with our calculator or the worked examples in our guide on how to calculate income tax before you submit.",
  ],
  [
    "Submit and save the receipt",
    "Submit the return, pay any balance due, and download the acknowledgment. Keep it with your records.",
  ],
];

const documents = [
  "CNIC and the mobile number and email linked to your IRIS account",
  "Salary certificate or payslips showing tax deducted by your employer",
  "Bank statements and a record of any bank profit or tax deducted on it",
  "Details of assets such as property, vehicles and savings, and any loans",
  "Records of other income, such as rent or freelance receipts",
];

const faqs = [
  [
    "What was the deadline for Tax Year 2026 returns?",
    "FBR first set 30 September 2026, then extended it to 15 October and again to 31 October 2026. Check the current FBR notice in case a further extension or change has been announced.",
  ],
  [
    "Which slabs apply to the return I file in 2026?",
    "A return for Tax Year 2026 covers income from July 2025 to June 2026, so the 2025-26 slabs apply. The 2026-27 slabs in our guides apply to the return you file for Tax Year 2027.",
  ],
  [
    "Can I still file after the deadline?",
    "FBR allows late returns, but a late return can carry a penalty and your name may appear on the Active Taxpayer List later than it otherwise would. Check the current FBR notice or ask a tax adviser before you file.",
  ],
  [
    "Do I need a tax consultant?",
    "Not necessarily. Many salaried people file their own return on IRIS. If you have business income, foreign income or complicated assets, a tax adviser can help.",
  ],
  [
    "Will filing make me a filer?",
    "Filing a return is what puts you on the Active Taxpayer List. Check your status with our ATL guide a little after you file.",
  ],
];

export default function Page() {
  return (
    <div className="bg-white p-8 rounded-xl shadow mt-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        How to File Income Tax Return Online in Pakistan: IRIS Step by Step
      </h1>

      <p className="mb-4 text-gray-700">
        You can file your income tax return in Pakistan online, on the FBR IRIS
        portal, without visiting an office. This guide covers who needs to file,
        the documents to keep ready, the steps on IRIS, and what to do if the
        deadline has passed.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Who Should File a Return
      </h2>

      <p className="mb-4 text-gray-700">
        You should file if your taxable income is above the tax-free limit, if you
        have business, rental or freelance income, or if you want to be on the
        Active Taxpayer List (ATL) to avoid the higher withholding taxes charged to
        non-filers. Even people whose salary is tax-free often file for this
        reason. See our{" "}
        <a href="/blog/filer-vs-non-filer" className="text-green-600 font-semibold hover:underline">
          filer vs non-filer guide
        </a>{" "}
        for the rate differences.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Documents to Keep Ready
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        {documents.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Steps to File on IRIS
      </h2>

      <ol className="list-decimal pl-6 space-y-3 mb-4 text-gray-700">
        {steps.map((s) => (
          <li key={s[0]}>
            <strong>{s[0]}.</strong> {s[1]}
          </li>
        ))}
      </ol>

      <p className="mb-4 text-gray-700">
        If this is your first time on IRIS, our guide on{" "}
        <a href="/how-to-register-on-fbr-iris" className="text-green-600 font-semibold hover:underline">
          how to register on FBR IRIS
        </a>{" "}
        covers the account setup in more detail.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Deadline and Tax Year
      </h2>

      <p className="mb-4 text-gray-700">
        For Tax Year 2026, FBR first set 30 September 2026 as the deadline and then
        extended it twice, to 15 October and then to 31 October 2026. Extensions
        are announced by FBR notice, so always check the current notice. If the
        deadline has passed, you can still file, but you may face a penalty, so
        file as soon as you can.
      </p>

      <p className="mb-4 text-gray-700">
        Note that a return for Tax Year 2026 covers income from July 2025 to June
        2026, so the 2025-26 slabs apply to it. The 2026-27 slabs in our{" "}
        <a href="/blog/income-tax-slabs-2026-27-pakistan" className="text-green-600 font-semibold hover:underline">
          slabs guide
        </a>{" "}
        apply to the return you will file for Tax Year 2027.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        After You File
      </h2>

      <p className="mb-4 text-gray-700">
        Keep your acknowledgment and supporting papers. Then check that your name
        appears on the Active Taxpayer List using our{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 font-semibold hover:underline">
          ATL status guide
        </a>
        . If you are not a filer yet and want the full process in one place, read{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 font-semibold hover:underline">
          how to become a filer
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Estimate Your Tax First
      </h2>

      <p className="mb-4 text-gray-700">
        Use our{" "}
        <a href="/" className="text-green-600 font-semibold hover:underline">
          Income Tax Calculator
        </a>{" "}
        or read{" "}
        <a href="/blog/how-to-calculate-income-tax" className="text-green-600 font-semibold hover:underline">
          how to calculate income tax
        </a>{" "}
        to check the amount before you submit.
      </p>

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
        Last updated December 2026. Deadlines, forms and the IRIS portal can change.
        This guide is general information, not tax advice. Always confirm the latest
        rules with the Federal Board of Revenue (FBR) before making financial
        decisions.
      </p>
    </div>
  );
}
