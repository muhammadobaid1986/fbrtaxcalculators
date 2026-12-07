import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer | FBR Tax Calculators",
  description:
    "FBR Tax Calculators is an independent website. Our calculators give estimates for information only and are not tax, legal or religious advice.",
};

export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10 text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Disclaimer</h1>
      <p className="text-sm text-gray-500 mb-6">Last updated December 2026</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Independent Website</h2>
      <p className="mb-4">
        This website is an independent platform and is not affiliated with, or
        endorsed by, the Federal Board of Revenue (FBR) Pakistan or any
        government body.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Estimates Only</h2>
      <p className="mb-4">
        All tax calculations and financial tools on this website are estimates
        based on publicly available information, such as the Income Tax
        Ordinance, 2001, the Finance Acts and the FBR rate cards. Your actual
        tax may differ depending on your personal circumstances, exemptions,
        credits, and how a rule is applied to your case.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Accuracy and Updates</h2>
      <p className="mb-4">
        We try to keep our rates and information accurate and up to date, and we
        show the month of the last update on our pages. Tax laws and rates change
        often, and sources do not always agree. Where a figure comes from news
        reports or is not clearly stated in an official document, we mark it as
        &quot;reported&quot;. If there is any difference between this website and
        the law or an FBR notification, the law and the FBR notification prevail.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Not Professional or Religious Advice</h2>
      <p className="mb-4">
        Nothing on this website is tax, legal, accounting or financial advice.
        Please consult a certified tax advisor or the official FBR resources
        before you file a return or make a financial decision. Our Zakat
        calculator gives a general estimate and is not a religious ruling
        (fatwa). Views differ between schools of thought, so please consult a
        qualified scholar for your own situation.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Advertising</h2>
      <p className="mb-4">
        This website may show advertisements, including ads served by Google
        AdSense. Ads are not an endorsement of any product or service. See our{" "}
        <Link className="text-green-700 underline" href="/privacy-policy">
          Privacy Policy
        </Link>{" "}
        for how cookies are used and how you can opt out of personalized ads.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">External Links</h2>
      <p className="mb-4">
        We link to external websites for your convenience. We are not responsible
        for their content or availability.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Limitation of Liability</h2>
      <p>
        By using this website, you agree that we are not responsible for any
        financial decisions, penalties or losses that result from relying on the
        calculations or information provided here. Use of this website is at your
        own risk.
      </p>
    </div>
  );
}
