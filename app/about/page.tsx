export const metadata = {
  title: "About FBR Tax Calculators | Who We Are and Where Our Rates Come From",
  description:
    "About FBR Tax Calculators: an independent Pakistan tax information site created by Muhammad Obaid Ullah, where our tax rates come from, how we update our guides and how to report a mistake.",
};

const tools = [
  ["Income tax calculator", "/"],
  ["Monthly tax calculator", "/monthly-tax-calculator-pakistan"],
  ["Salary after tax calculator", "/salary-after-tax-calculator"],
  ["Tax slab finder", "/tax-slab-finder-pakistan"],
  ["Property advance tax calculator", "/property-advance-tax-calculator-pakistan"],
  ["Freelancer and IT tax calculator", "/freelancer-it-tax-calculator-pakistan"],
];

const guides = [
  ["Pakistan income tax guide 2026-27", "/blog/pakistan-income-tax-guide"],
  ["Income tax slabs 2026-27", "/blog/income-tax-slabs-2026-27-pakistan"],
  ["Filer vs non-filer", "/blog/filer-vs-non-filer"],
  ["How to file a return on IRIS", "/blog/how-to-file-tax-return-online"],
  ["How to become a filer", "/how-to-become-a-filer"],
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto bg-white p-10 rounded-2xl shadow mt-10 leading-relaxed">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">
        About FBR Tax Calculators
      </h1>

      <p className="mb-4 text-gray-700">
        FBR Tax Calculators is an independent website that explains income tax in
        Pakistan and gives free calculators for salary tax, take-home pay, filer
        and non-filer rates, property and freelancer tax. It was created and is
        maintained by Muhammad Obaid Ullah.
      </p>

      <p className="mb-4 text-gray-700">
        The site is not part of the Federal Board of Revenue (FBR) or any
        government body. It exists to put the rules and rates in plain language,
        with worked examples, so you can check your own numbers before you rely on
        them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        What You Will Find Here
      </h2>

      <p className="mb-2 text-gray-700">Calculators:</p>
      <ul className="list-disc pl-6 space-y-1 text-gray-700 mb-4">
        {tools.map((t) => (
          <li key={t[1]}>
            <a href={t[1]} className="text-green-600 font-semibold hover:underline">
              {t[0]}
            </a>
          </li>
        ))}
      </ul>

      <p className="mb-2 text-gray-700">Guides:</p>
      <ul className="list-disc pl-6 space-y-1 text-gray-700 mb-6">
        {guides.map((g) => (
          <li key={g[1]}>
            <a href={g[1]} className="text-green-600 font-semibold hover:underline">
              {g[0]}
            </a>
          </li>
        ))}
      </ul>

      <p className="mb-4 text-gray-700">
        See all articles on the{" "}
        <a href="/blog" className="text-green-600 font-semibold hover:underline">
          tax guides page
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Where Our Rates Come From
      </h2>

      <p className="mb-4 text-gray-700">
        Tax rates and rules in our guides and calculators are based on the Finance
        Act and the income tax rate cards that FBR publishes on its website, and we
        compare them with reports on the budget from major Pakistani news outlets.
        Where a figure rests on a single report, or is not confirmed in the
        official text, the page says so instead of presenting it as certain.
      </p>

      <p className="mb-4 text-gray-700">
        You can check the official sources yourself:
      </p>

      <ul className="list-disc pl-6 space-y-1 text-gray-700 mb-6">
        <li>
          <a
            href="https://www.fbr.gov.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 font-semibold hover:underline"
          >
            Federal Board of Revenue (fbr.gov.pk)
          </a>
        </li>
        <li>
          <a
            href="https://iris.fbr.gov.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 font-semibold hover:underline"
          >
            FBR IRIS portal (iris.fbr.gov.pk)
          </a>
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        How We Keep Pages Up to Date
      </h2>

      <p className="mb-4 text-gray-700">
        Every guide shows the month it was last updated. When a new Finance Act or
        an FBR notice changes the slabs or rates, we update the calculators and the
        affected guides. Tax rules can change in any budget, so always compare a
        figure on this site with the current FBR rate card before you act on it.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Not Tax Advice
      </h2>

      <p className="mb-4 text-gray-700">
        Everything on this site is general information, not tax, legal or
        financial advice, and our calculators give estimates based on the salary
        or figures you enter. For decisions that matter, confirm the rules with
        FBR or a qualified tax professional. Read our{" "}
        <a href="/disclaimer" className="text-green-600 font-semibold hover:underline">
          disclaimer
        </a>{" "}
        and{" "}
        <a href="/privacy-policy" className="text-green-600 font-semibold hover:underline">
          privacy policy
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Corrections and Contact
      </h2>

      <p className="mb-4 text-gray-700">
        If you find a mistake, an out-of-date rate or a broken link, please tell
        us. Write to{" "}
        <a
          href="mailto:fbrtaxcalculators@gmail.com"
          className="text-green-600 font-semibold hover:underline"
        >
          fbrtaxcalculators@gmail.com
        </a>{" "}
        or use the{" "}
        <a href="/contact" className="text-green-600 font-semibold hover:underline">
          contact page
        </a>
        . Please include the page link and the figure you think is wrong.
      </p>
    </div>
  );
}
