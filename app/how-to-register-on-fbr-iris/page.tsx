export const metadata = {
  title: "How to Register on FBR IRIS: Step by Step Guide for Individuals",
  description:
    "How to register on the FBR IRIS portal as an individual in Pakistan: what you need, the steps from registration to your password and PIN, how to log in, what to do if you forget your password, and what comes next.",
};

const needs = [
  "A computer and an internet connection",
  "A mobile phone with a SIM registered against your own CNIC",
  "A personal email address that belongs to you",
  "Your CNIC details, address and income source",
];

const steps = [
  [
    "Open the IRIS login page",
    "Go to iris.fbr.gov.pk in your browser. This is the FBR portal for income tax, and it is the only place where an income tax return can be filed online.",
  ],
  [
    "Choose registration for an unregistered person",
    "Click the link for registration for an unregistered person and fill in your details, including your CNIC, name, date of birth, address and the mobile number and email you will use.",
  ],
  [
    "Verify your mobile number and email",
    "IRIS sends one code to your mobile number and one to your email. Enter both in the matching fields and press Submit. If a code does not arrive within a couple of minutes, use the resend button.",
  ],
  [
    "Receive your password and PIN",
    "After you submit, FBR sends your password and PIN to your email and mobile. Keep both safe, because you need them every time you log in.",
  ],
  [
    "Log in and finish your registration",
    "Your user ID is your 13-digit CNIC without dashes. Log in with it and the password, and complete the remaining registration details inside IRIS. Once you are enrolled, FBR treats you as a registered taxpayer.",
  ],
];

const faqs = [
  [
    "What is my user ID for IRIS?",
    "For a Pakistani individual it is your 13-digit CNIC (or NICOP) number, without dashes.",
  ],
  [
    "I forgot my IRIS password. What do I do?",
    "On the IRIS login screen use the password reset option. A six-digit code is sent to your registered mobile number and email, and you enter both codes to set a new password.",
  ],
  [
    "Can I change my password or PIN later?",
    "Yes. After you log in, use the Change Password and Change PIN links at the top right of the screen.",
  ],
  [
    "Can a company or AOP register online?",
    "FBR says online registration is available only for individuals. Companies and associations of persons follow a different process, so check the FBR registration page.",
  ],
  [
    "Does registering make me a filer?",
    "No. Registration gives you an account and an NTN, but you become a filer when you file a return and your name appears on the Active Taxpayer List.",
  ],
  [
    "Will FBR ask for documents?",
    "Some registrations ask for supporting papers, such as a copy of your CNIC, a recent utility bill or a payslip if you are salaried. What is needed can change, so follow the current instructions on the FBR site.",
  ],
];

export default function Page() {
  return (
    <div className="bg-white p-8 rounded-xl shadow mt-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        How to Register on FBR IRIS
      </h1>

      <p className="mb-4 text-gray-700">
        FBR IRIS is the online portal where individuals register as taxpayers and
        file income tax returns in Pakistan. Registering takes five steps and
        gives you a login, a password and a PIN. This guide covers what you need
        before you start, the steps in order and what to do next.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What You Need Before You Start
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        {needs.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>

      <p className="mb-4 text-gray-700">
        For an individual, your 13-digit CNIC works as your National Tax Number
        (NTN) and registration number, so you do not need to apply for a separate
        number first.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Steps to Register
      </h2>

      <ol className="list-decimal pl-6 space-y-3 mb-4 text-gray-700">
        {steps.map((s) => (
          <li key={s[0]}>
            <strong>{s[0]}.</strong> {s[1]}
          </li>
        ))}
      </ol>

      <p className="mb-4 text-gray-700 text-sm">
        Screens and menus on IRIS can change, so follow the current instructions
        on the FBR site if a step looks different from this guide.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What to Do After Registering
      </h2>

      <p className="mb-4 text-gray-700">
        Registration is only the first part of becoming a filer. Next you file your
        income tax return, and once it is processed your name can appear on the
        Active Taxpayer List. Follow our{" "}
        <a href="/blog/how-to-file-tax-return-online" className="text-green-600 font-semibold hover:underline">
          IRIS filing guide
        </a>{" "}
        for the steps and the documents, and read{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 font-semibold hover:underline">
          how to become a filer
        </a>{" "}
        for the whole process in order. Later, check your status with the{" "}
        <a href="/atl-status-check-pakistan" className="text-green-600 font-semibold hover:underline">
          ATL status guide
        </a>
        .
      </p>

      <p className="mb-4 text-gray-700">
        Wondering what you gain? See the{" "}
        <a href="/blog/filer-vs-non-filer" className="text-green-600 font-semibold hover:underline">
          filer vs non-filer comparison
        </a>
        .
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
        Last updated December 2026. FBR services, forms and websites can change.
        This guide is general information, not tax advice. Always confirm the latest
        rules with the Federal Board of Revenue (FBR) before making financial
        decisions.
      </p>
    </div>
  );
}
