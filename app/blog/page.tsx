import Link from "next/link";
import RelatedLinks from "../../components/RelatedLinks";

export const metadata = {
  title: "Pakistan Tax Guides & Articles | FBR Tax Calculators",
  description:
    "Read practical Pakistan tax guides for 2026-27: income tax slabs, salary tax examples, filer vs non-filer, filing a return on IRIS, bank profit, property, vehicles, prize bonds and freelancers.",
};

const sections = [
  {
    heading: "Start Here: Income Tax Basics",
    posts: [
      {
        title: "Pakistan Income Tax Guide 2026-27",
        link: "/blog/pakistan-income-tax-guide",
        text: "An overview of who pays, how salary tax is deducted and which guide to read next.",
      },
      {
        title: "Income Tax Slabs 2026-27",
        link: "/blog/income-tax-slabs-2026-27-pakistan",
        text: "The full salaried slab table, a comparison with 2025-26 and worked examples.",
      },
      {
        title: "How to Calculate Income Tax",
        link: "/blog/how-to-calculate-income-tax",
        text: "A step-by-step method with a slab-by-slab example and four salary examples.",
      },
      {
        title: "Tax Free Salary in Pakistan",
        link: "/blog/tax-free-salary-pakistan",
        text: "The Rs 600,000 tax-free limit and how much tax you pay just above it.",
      },
      {
        title: "FBR Tax Rates 2026-27 at a Glance",
        link: "/blog/fbr-tax-rates-2026-explained",
        text: "Salary slabs and the main withholding taxes on one page.",
      },
      {
        title: "Latest Budget 2026-27 Income Tax Slabs",
        link: "/latest-budget-2026-27-tax-slabs",
        text: "What the budget changed for salaried people.",
      },
    ],
  },
  {
    heading: "Filer Status and Filing a Return",
    posts: [
      {
        title: "Filer vs Non-Filer in Pakistan",
        link: "/blog/filer-vs-non-filer",
        text: "Tax rates for filers and non-filers on bank profit, property, prize bonds and cash withdrawals.",
      },
      {
        title: "How to Become a Filer",
        link: "/how-to-become-a-filer",
        text: "Register, file your return and get onto the Active Taxpayer List.",
      },
      {
        title: "How to Register on FBR IRIS",
        link: "/how-to-register-on-fbr-iris",
        text: "What you need, the registration steps, your user ID, password and PIN.",
      },
      {
        title: "How to File Income Tax Return Online",
        link: "/blog/how-to-file-tax-return-online",
        text: "IRIS filing steps, documents to keep ready and the Tax Year 2026 deadline.",
      },
      {
        title: "How to Check ATL Status",
        link: "/atl-status-check-pakistan",
        text: "Check the Active Taxpayer List by SMS to 9966, on IRIS or by download.",
      },
    ],
  },
  {
    heading: "Other Taxes",
    posts: [
      {
        title: "Tax on Bank Profit",
        link: "/tax-on-bank-profit",
        text: "How profit on deposits is taxed for filers and non-filers.",
      },
      {
        title: "Tax on Foreign Remittances",
        link: "/tax-on-remittances-pakistan",
        text: "Why family remittances are not taxed and when the cash withdrawal tax applies.",
      },
      {
        title: "Tax on Freelancers",
        link: "/tax-on-freelancers-pakistan",
        text: "Tax on freelance and IT export income, with and without PSEB registration.",
      },
      {
        title: "Tax on Prize Bonds",
        link: "/tax-on-prize-bonds-pakistan",
        text: "Tax on prize bond winnings for filers and non-filers.",
      },
      {
        title: "Tax on Car Registration",
        link: "/tax-on-car-registration",
        text: "Advance tax on vehicle registration and transfer.",
      },
            {
        title: "Property Advance Tax Rates and Calculator",
        link: "/property-advance-tax-calculator-pakistan",
        text: "Section 236K and 236C rates for filers and non-filers, with a calculator and example.",
      },
    ],
  },
  {
    heading: "Salary Tax Examples",
    posts: [
      {
        title: "Income Tax on Rs 100,000 Salary",
        link: "/income-tax-on-100000-salary-pakistan",
        text: "Monthly and yearly tax on a Rs 100,000 monthly salary.",
      },
      {
        title: "Income Tax on Rs 150,000 Salary",
        link: "/income-tax-on-150000-salary-pakistan",
        text: "Monthly and yearly tax on a Rs 150,000 monthly salary.",
      },
      {
        title: "Income Tax on Rs 200,000 Salary",
        link: "/income-tax-on-200000-salary-pakistan",
        text: "Monthly and yearly tax on a Rs 200,000 monthly salary.",
      },
      {
        title: "Income Tax on Rs 250,000 Salary",
        link: "/income-tax-on-250000-salary-pakistan",
        text: "Monthly and yearly tax on a Rs 250,000 monthly salary.",
      },
      {
        title: "Income Tax on Rs 300,000 Salary",
        link: "/income-tax-on-300000-salary-pakistan",
        text: "Monthly and yearly tax on a Rs 300,000 monthly salary.",
      },
    ],
  },
];

export default function Blog() {
  return (
    <div className="max-w-6xl mx-auto mt-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-6">
        Tax Guides & Articles
      </h1>

      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
        Pakistan tax guides for 2026-27, covering income tax slabs, salary tax,
        filer status, filing a return on IRIS, and the main withholding taxes.
        Each guide uses rates reported for the Finance Act 2026 and shows the
        date it was last updated.
      </p>

      {sections.map((section) => (
        <div key={section.heading} className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{section.heading}</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {section.posts.map((post) => (
              <div key={post.link} className="card p-6 hover:scale-105 transition transform">
                <h3 className="text-xl font-bold mb-2 gradient-text">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{post.text}</p>
                <Link href={post.link} className="text-green-600 font-semibold">
                  Read Full Article →
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-16 bg-white rounded-2xl shadow p-8">
        <h2 className="text-2xl font-bold mb-4">
          Why Read Our Tax Guides?
        </h2>

        <p className="text-gray-700 mb-4">
          Our articles explain Pakistan tax rules in simple language with worked
          examples, so you can check your own salary or transaction.
        </p>

        <p className="text-gray-700">
          Tax rates can change in any budget, so always compare a guide with the
          current FBR rate card before you act. These guides are general
          information, not tax advice.
        </p>
      </div>

      <RelatedLinks
        title="Popular Tax Tools"
        links={[
          {
            title: "Income Tax Calculator Pakistan",
            href: "/",
          },
          {
            title: "Salary After Tax Calculator",
            href: "/salary-after-tax-calculator",
          },
          {
            title: "Monthly Tax Calculator Pakistan",
            href: "/monthly-tax-calculator-pakistan",
          },
          {
            title: "Tax Slab Finder Pakistan",
            href: "/tax-slab-finder-pakistan",
          },
        ]}
      />
    </div>
  );
}
