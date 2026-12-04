export const metadata = {
  title: "Contact FBR Tax Calculators | Report a Mistake or Ask a Question",
  description:
    "Contact FBR Tax Calculators by email to report a wrong rate, a broken link or an error in a calculator, or to send feedback and suggestions about our Pakistan tax guides.",
};

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <p className="mb-4 text-gray-700">
        FBR Tax Calculators is created and maintained by Muhammad Obaid Ullah.
        If you have a question, a correction or a suggestion about our tax
        calculators and guides, send us an email. We read every message.
      </p>

      <p className="mb-6 text-gray-700">
        Email:{" "}
        <a
          href="mailto:fbrtaxcalculators@gmail.com"
          className="text-green-600 font-semibold hover:underline"
        >
          fbrtaxcalculators@gmail.com
        </a>
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What You Can Write to Us About
      </h2>

      <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
        <li>A tax rate or figure that looks wrong or out of date</li>
        <li>A calculator that gives a result you do not expect</li>
        <li>A broken link or a page that does not open</li>
        <li>A guide you would like us to add</li>
        <li>General feedback about the site</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        When You Report a Mistake
      </h2>

      <p className="mb-4 text-gray-700">
        Please include the link of the page, the figure you think is wrong and, if
        you can, the FBR rate card or notice that shows the correct figure. This
        helps us check the problem and correct it faster.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What We Cannot Do
      </h2>

      <p className="mb-4 text-gray-700">
        We are an independent information site, not a tax firm and not part of the
        Federal Board of Revenue (FBR). We cannot give personal tax advice, file a
        return for you or look up your FBR account. For those, use the{" "}
        <a
          href="https://iris.fbr.gov.pk"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 font-semibold hover:underline"
        >
          FBR IRIS portal
        </a>{" "}
        or a qualified tax professional.
      </p>

      <p className="mb-4 text-gray-700">
        For your safety, never send your passwords, PINs or full CNIC number by
        email.
      </p>

      <p className="mb-4 text-gray-700">
        Learn more about us on the{" "}
        <a href="/about" className="text-green-600 font-semibold hover:underline">
          About page
        </a>
        , and read our{" "}
        <a href="/disclaimer" className="text-green-600 font-semibold hover:underline">
          disclaimer
        </a>{" "}
        and{" "}
        <a href="/privacy-policy" className="text-green-600 font-semibold hover:underline">
          privacy policy
        </a>
        .
      </p>
    </div>
  );
}
