import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | FBR Tax Calculators",
  description:
    "How FBR Tax Calculators handles visitor data, cookies and Google AdSense advertising, and how you can opt out of personalized ads.",
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10 text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-6">Last updated December 2026</p>

      <p className="mb-4">
        At FBR Tax Calculators, accessible from https://fbrtaxcalculators.com,
        one of our main priorities is the privacy of our visitors. This policy
        explains what information is collected when you use this website and how
        it is used.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Information We Collect</h2>
      <p className="mb-4">
        We do not ask you to create an account, and we do not collect personal
        information unless you choose to send it to us, for example by contacting
        us. The numbers you type into our calculators (salary, amounts, assets and
        so on) are used only to show you a result on your own screen.
      </p>
            <p className="mb-4">
        Like most websites, we and our service providers may collect non-personal
        data such as browser type, device type, approximate location, referring
        page and pages visited. We use this for analytics and to improve the site.
      </p>
      <p className="mb-4">
        We use Google Analytics, a web analytics service provided by Google, to
        understand how visitors use this website. Google Analytics uses cookies
        to collect information such as the pages you visit and how long you stay.
        You can stop your data being used by Google Analytics by installing the{" "}
        <a
          className="text-green-700 underline"
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Analytics opt-out browser add-on
        </a>
        .
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Cookies</h2>
      <p className="mb-4">
        Cookies are small files stored on your device. We use cookies to make the
        site work and to understand how it is used. Cookies may also be set by
        third-party vendors, including Google, to show advertising. You can turn
        off or delete cookies in your browser settings, but some parts of the
        website may not work as intended.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Google AdSense and Advertising</h2>
      <p className="mb-4">
        We may show advertisements served by Google AdSense. Google, as a
        third-party vendor, uses cookies to serve ads on this site. Google uses
        advertising cookies, including the DoubleClick cookie, to show ads to you
        based on your visits to this and other websites on the Internet.
      </p>
      <p className="mb-4">
        If we add other advertising networks, they may also use cookies to show
        ads, and we will update this page to say so.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">How to Opt Out of Personalized Ads</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          You can opt out of personalized advertising from Google by visiting{" "}
          <a
            className="text-green-700 underline"
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </li>
        <li>
          You can opt out of the use of cookies by many third-party vendors for
          personalized advertising by visiting{" "}
          <a
            className="text-green-700 underline"
            href="https://www.aboutads.info"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.aboutads.info
          </a>{" "}
          or the{" "}
          <a
            className="text-green-700 underline"
            href="https://optout.networkadvertising.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Network Advertising Initiative opt-out page
          </a>
          .
        </li>
        <li>
          To learn how Google uses information from sites that use its services,
          see{" "}
          <a
            className="text-green-700 underline"
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google&apos;s page on partner sites
          </a>
          .
        </li>
      </ul>
      <p className="mb-4">
        Opting out does not remove ads from this website. It only means the ads
        you see will be less personalized to you.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Third-Party Links</h2>
      <p className="mb-4">
        This website links to other websites, such as FBR pages. We do not control
        these sites and are not responsible for their content or privacy
        practices. Please read their own privacy policies.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Children&apos;s Privacy</h2>
      <p className="mb-4">
        This website is not directed at children under 13, and we do not knowingly
        collect personal information from them.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Data Security</h2>
      <p className="mb-4">
        We take reasonable measures to protect the information we handle. No
        method of transmission or storage over the Internet is completely secure,
        so we cannot guarantee absolute security.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Changes to This Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. The date at the top
        of this page shows when it was last changed.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy, please contact us through
        our{" "}
        <Link className="text-green-700 underline" href="/contact">
          Contact page
        </Link>
        . See also our{" "}
        <Link className="text-green-700 underline" href="/disclaimer">
          Disclaimer
        </Link>
        .
      </p>
    </div>
  );
}
