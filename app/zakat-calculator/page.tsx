import type { Metadata } from "next";
import Link from "next/link";
import ZakatCalculator from "./ZakatCalculator";

export const metadata: Metadata = {
  title: "Zakat Calculator Pakistan 2026-27 (Nisab Rs 503,529)",
  description:
    "Free Zakat calculator for Pakistan. Add cash, gold, silver and business assets, subtract debts, and compare with the government nisab of Rs 503,529 or the silver and gold nisab.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "How much is zakat in Pakistan?",
    a: "Zakat is 2.5% of your net zakatable wealth, provided the wealth is at or above the nisab and you have held it for a full lunar year.",
  },
  {
    q: "What is the zakat nisab in Pakistan for 2026?",
    a: "The Administrator General Zakat notified a nisab of Rs 503,529 in February 2026. This is the figure used for zakat deduction from savings accounts. The nisab itself is defined as 52.5 tola (612.36 grams) of silver or 7.5 tola (87.48 grams) of gold.",
  },
  {
    q: "Which nisab should I use, silver or gold?",
    a: "Most Pakistanis follow the Hanafi school, which uses the silver nisab for cash and mixed assets. The gold nisab is mainly used when gold is your only zakatable asset. Because silver is much cheaper, the silver nisab is far lower and more people cross it. The calculator lets you try each one.",
  },
  {
    q: "Why is the nisab different from the government nisab?",
    a: "The government figure is a fixed amount announced once a year. The silver and gold nisab move with the market price on the day you calculate. Silver and gold prices differ between sources, so enter the rate you trust for your own calculation.",
  },
  {
    q: "Can I subtract my debts?",
    a: "Many scholars allow deducting debts that you must repay soon from your zakatable wealth. The calculator subtracts the debts you enter. If your situation is complicated, such as long-term loans or a mortgage, ask a qualified scholar.",
  },
  {
    q: "Is zakat due on gold jewellery?",
    a: "Scholars differ on this. Many scholars following the Hanafi school treat gold and silver jewellery as zakatable. Please confirm with a scholar you trust.",
  },
  {
    q: "Is zakat the same as income tax?",
    a: "No. Zakat is a religious obligation on wealth, while income tax is a legal obligation on income. They are calculated differently. See our income tax calculators for tax.",
  },
];

export default function ZakatCalculatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-green-950 pt-10 pb-16 px-4 rounded-3xl text-gray-200">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-center text-yellow-300">
          🕌 Zakat Calculator Pakistan 2026-27
        </h1>
        <p className="text-center text-gray-300 mb-2">
          Enter your cash, gold, silver, business assets and debts to see how much
          zakat (2.5%) you owe. Compare your net wealth with the government nisab
          of Rs 503,529, or with the silver or gold nisab at today's rate.
        </p>
        <p className="text-center text-sm text-yellow-200 mb-8">
          Last updated December 2026
        </p>

        <ZakatCalculator />

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">
            Zakat nisab in Pakistan
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-yellow-400/40">
            <table className="w-full text-sm text-left">
              <thead className="bg-green-950/70 text-yellow-200">
                <tr>
                  <th className="p-3">Item</th>
                  <th className="p-3">Value</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-yellow-400/20 bg-green-900/40">
                  <td className="p-3">Zakat rate</td>
                  <td className="p-3">2.5% of net zakatable wealth</td>
                </tr>
                <tr className="border-t border-yellow-400/20 bg-green-900/40">
                  <td className="p-3">Silver nisab</td>
                  <td className="p-3">52.5 tola (612.36 grams)</td>
                </tr>
                <tr className="border-t border-yellow-400/20 bg-green-900/40">
                  <td className="p-3">Gold nisab</td>
                  <td className="p-3">7.5 tola (87.48 grams)</td>
                </tr>
                <tr className="border-t border-yellow-400/20 bg-green-900/40">
                  <td className="p-3">Government nisab (notified February 2026)</td>
                  <td className="p-3">Rs 503,529</td>
                </tr>
                <tr className="border-t border-yellow-400/20 bg-green-900/40">
                  <td className="p-3">Previous year's government nisab</td>
                  <td className="p-3">Rs 179,689</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            The government announces a new nisab once a year, and this page is
            updated when it changes. Market prices of gold and silver differ between
            sources, so please check the current tola rate before using the silver
            or gold nisab option.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">
            What counts towards zakat?
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>Cash in hand and money in bank accounts</li>
            <li>Gold and silver (see the jewellery question below)</li>
            <li>Business stock and goods held for trade</li>
            <li>Money lent to others that you expect to get back</li>
          </ul>
          <p className="mt-3 text-gray-300">
            Your own house, the car you use and everyday household items are
            generally not counted. You then subtract the debts you owe, and pay 2.5%
            if the remaining wealth is at or above the nisab and a full lunar year
            has passed.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">Worked examples</h2>
          <div className="space-y-4">
            <div className="bg-green-900/50 border border-yellow-400/30 rounded-2xl p-5">
              <h3 className="font-semibold text-yellow-200 mb-2">
                Example 1: Cash above the nisab
              </h3>
              <p>Cash Rs 1,200,000 minus debts Rs 200,000 = Rs 1,000,000.</p>
              <p>
                This is above the government nisab of Rs 503,529, so zakat is 2.5% of
                Rs 1,000,000 = Rs 25,000.
              </p>
            </div>
            <div className="bg-green-900/50 border border-yellow-400/30 rounded-2xl p-5">
              <h3 className="font-semibold text-yellow-200 mb-2">
                Example 2: Below the nisab
              </h3>
              <p>
                Net wealth of Rs 400,000 is below Rs 503,529, so no zakat is due.
              </p>
            </div>
            <div className="bg-green-900/50 border border-yellow-400/30 rounded-2xl p-5">
              <h3 className="font-semibold text-yellow-200 mb-2">
                Example 3: Business owner
              </h3>
              <p>
                Business stock Rs 2,000,000 plus cash Rs 500,000 minus debts Rs 300,000
                = Rs 2,200,000.
              </p>
              <p>Zakat: 2.5% of Rs 2,200,000 = Rs 55,000.</p>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={i}
                className="bg-green-900/50 border border-yellow-400/30 rounded-2xl p-4"
              >
                <summary className="cursor-pointer font-semibold text-yellow-200">
                  {f.q}
                </summary>
                <p className="mt-3 text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="bg-gradient-to-r from-green-800 to-emerald-700 p-8 rounded-3xl text-center border border-yellow-400">
            <h2 className="text-2xl font-bold text-white mb-4">
              ✅ Related Tools & Guides
            </h2>
            <div className="flex flex-col md:flex-row flex-wrap gap-4 justify-center">
              <Link
                href="/"
                className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
              >
                💰 Income Tax Calculator
              </Link>
              <Link
                href="/withholding-tax-calculator"
                className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
              >
                🧾 Withholding Tax
              </Link>
              <Link
                href="/freelancer-it-tax-calculator-pakistan"
                className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
              >
                💻 Freelancer Tax
              </Link>
              <Link
                href="/property-advance-tax-calculator-pakistan"
                className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
              >
                🏠 Property Advance Tax
              </Link>
            </div>
          </div>
        </section>

        <p className="mt-10 text-xs text-gray-400 text-center">
          Disclaimer: This calculator gives a general estimate for information only.
          It is not a religious ruling (fatwa) or tax advice. Views differ between
          schools of thought, so please consult a qualified scholar for your own
          situation. Nisab figures are as notified or reported at the time of writing.
        </p>
      </div>
    </div>
  );
}
