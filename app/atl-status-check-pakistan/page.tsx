export const metadata = {
  title: "How to Check ATL Status in Pakistan: SMS 9966, IRIS and Download Methods",
  description:
    "How to check whether you are on the FBR Active Taxpayer List (ATL): SMS to 9966 with your CNIC, the IRIS online check and the downloadable list, what Active and Inactive mean, and what to do if you are not listed.",
  alternates: {
    canonical: "https://fbrtaxcalculators.com/atl-status-check-pakistan",
  },
};

const methods = [
  [
    "SMS to 9966",
    "Type ATL, a space, then your 13-digit CNIC without dashes, and send it to 9966. For a company or AOP, use the 7-digit NTN instead of the CNIC. The reply shows your name and whether your ATL status is Active or Inactive.",
  ],
  [
    "IRIS online verification",
    "On the FBR IRIS online verification page, choose NTN, CNIC, passport number or registration number, enter the number, select the date, enter the captcha and press verify.",
  ],
  [
    "Download the ATL",
    "FBR publishes the full Active Taxpayer List for download. Open it and search for your CNIC, NTN or name. Use this if the other methods are not working.",
  ],
];

const faqs = [
  [
    "What does Inactive mean in the ATL reply?",
    "Inactive means you are not on the Active Taxpayer List at that moment, so you are treated as a non-filer for withholding tax. Withholding agents such as banks use this status.",
  ],
  [
    "I filed my return but my status is Inactive. Why?",
    "The list is updated after FBR processes returns, so a recent filing may not show yet. A late return or a return that does not meet the requirements can also leave you off the list. Check the current FBR notice, and if the status does not change, ask a tax adviser or contact FBR.",
  ],
  [
    "Is an ATL check on a third-party site official?",
    "Use FBR channels (the 9966 SMS, IRIS or the downloaded list). The law treats the Active Taxpayer List as the proof of filer status, and no other evidence is accepted.",
  ],
  [
    "Can I check someone else’s status?",
    "The ATL is a public list, so you can check a CNIC or NTN the same way. Banks, dealers and property offices use it to decide which tax rate applies.",
  ],
  [
    "How do I get onto the ATL?",
    "Register on IRIS and file your income tax return. Our guide on how to become a filer covers the steps in order.",
  ],
];

export default function Page() {
  return (
    <div className="bg-white p-8 rounded-xl shadow mt-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        How to Check ATL Status in Pakistan
      </h1>

      <p className="mb-4 text-gray-700">
        The Active Taxpayer List (ATL) is the FBR list that decides whether you
        are treated as a filer or a non-filer. Banks, car dealers and property
        offices check it before they deduct tax, so knowing your status before a
        transaction can save you money. This guide shows the three ways FBR offers
        to check it and what the result means.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        Three Ways to Check Your ATL Status
      </h2>

      <ol className="list-decimal pl-6 space-y-3 mb-4 text-gray-700">
        {methods.map((m) => (
          <li key={m[0]}>
            <strong>{m[0]}.</strong> {m[1]}
          </li>
        ))}
      </ol>

      <p className="mb-4 text-gray-700 text-sm">
        FBR also runs a separate SMS for AJK, and there is an FBR mobile app for
        tax services. Menus and links on the FBR site can change, so use the
        current FBR page if a step looks different.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What the Result Means
      </h2>

      <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-700">
        <li>
          <strong>Active:</strong> you are on the ATL, so the lower filer rates
          apply to bank profit, property, vehicles and cash withdrawals.
        </li>
        <li>
          <strong>Inactive:</strong> you are not on the ATL, so the higher
          non-filer rates apply until you are added.
        </li>
      </ul>

      <p className="mb-4 text-gray-700">
        The rate difference can be large. For example, a non-filer pays 40% on bank
        profit against 20% for a filer, and 0.8% on cash withdrawals above Rs
        50,000 in a day, which filers do not pay. See the full{" "}
        <a href="/blog/filer-vs-non-filer" className="text-green-600 font-semibold hover:underline">
          filer vs non-filer comparison
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        If You Are Not on the ATL
      </h2>

      <p className="mb-4 text-gray-700">
        You get onto the list by filing an income tax return. If you have not
        registered yet, start with{" "}
        <a href="/how-to-register-on-fbr-iris" className="text-green-600 font-semibold hover:underline">
          how to register on FBR IRIS
        </a>
        , then follow our{" "}
        <a href="/blog/how-to-file-tax-return-online" className="text-green-600 font-semibold hover:underline">
          IRIS filing guide
        </a>
        . The whole process in order is in{" "}
        <a href="/how-to-become-a-filer" className="text-green-600 font-semibold hover:underline">
          how to become a filer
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
        Last updated December 2026. FBR services, numbers and websites can change.
        This guide is general information, not tax advice. Always confirm the latest
        rules with the Federal Board of Revenue (FBR) before making financial
        decisions.
      </p>
    </div>
  );
}
