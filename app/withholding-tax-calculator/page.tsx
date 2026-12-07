import type { Metadata } from "next";
import WithholdingTaxCalculator from "./WithholdingTaxCalculator";

export const metadata: Metadata = {
  title: "Withholding Tax Calculator Pakistan 2026-27 (Filer & Non-Filer Rates)",
  description:
    "Calculate withholding tax in Pakistan for tax year 2026-27. Choose the payment type and filer or non-filer status. Rates checked against the FBR Withholding Tax Rate Card (Finance Act 2026).",
};

type Row = { section: string; item: string; filer: string; nonFiler: string };

const RATES: Row[] = [
  { section: "151", item: "Bank profit / deposit yield", filer: "20%", nonFiler: "40%" },
  { section: "151", item: "Profit on other debt (e.g. National Savings certificates), reported", filer: "15%", nonFiler: "30%" },
  { section: "150", item: "Dividend (general companies, REIT)", filer: "15%", nonFiler: "30%" },
  { section: "156", item: "Prize bond / crossword puzzle prize", filer: "15%", nonFiler: "30%" },
  { section: "156", item: "Lottery, raffle, quiz, sales-promotion prize", filer: "20%", nonFiler: "40%" },
  { section: "153(1)(a)", item: "Sale of goods: company supplier", filer: "5%", nonFiler: "10%" },
  { section: "153(1)(a)", item: "Sale of goods: individual / AOP supplier", filer: "5.5%", nonFiler: "11%" },
  { section: "153(1)(b)", item: "Services (general)", filer: "14%", nonFiler: "28%" },
  { section: "153(1)(b)", item: "IT and IT-enabled services", filer: "4%", nonFiler: "8%" },
  { section: "153(1)(b)", item: "Independent professionals (doctor, lawyer, architect, accountant, software developer)", filer: "15%", nonFiler: "30%" },
  { section: "153(1)(c)", item: "Contract execution: company", filer: "7.5%", nonFiler: "15%" },
  { section: "153(1)(c)", item: "Contract execution: any other case", filer: "8%", nonFiler: "16%" },
  { section: "233", item: "Brokerage and commission (general)", filer: "12%", nonFiler: "24%" },
  { section: "233", item: "Commission to advertising agents", filer: "10%", nonFiler: "20%" },
  { section: "154A", item: "Export of IT services (PSEB-registered)", filer: "0.25%", nonFiler: "0.25%" },
  { section: "154A", item: "Export of other services", filer: "1%", nonFiler: "1%" },
  { section: "154B", item: "Social media creator / influencer revenue", filer: "5%", nonFiler: "10%" },
  { section: "153(2A)", item: "Digitally ordered goods/services (payment intermediary)", filer: "1%", nonFiler: "2%" },
  { section: "236C", item: "Property sale (seller)", filer: "2.75%", nonFiler: "11.5%" },
  { section: "236K", item: "Property purchase up to Rs 50 million (buyer)", filer: "1.25%", nonFiler: "10.5%" },
  { section: "236K", item: "Property purchase Rs 50 to 100 million (buyer)", filer: "1.25%", nonFiler: "14.5%" },
  { section: "236K", item: "Property purchase above Rs 100 million (buyer)", filer: "1.25%", nonFiler: "18.5%" },
  { section: "236Y", item: "Amount sent abroad via credit/debit/prepaid card", filer: "0.5%", nonFiler: "1%" },
  { section: "236", item: "Mobile, internet and prepaid card bill", filer: "15%", nonFiler: "15%" },
  { section: "231AB", item: "Cash withdrawal from bank (non-filers only)", filer: "Nil", nonFiler: "0.8%" },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is withholding tax in Pakistan?",
    a: "Withholding tax is income tax that the payer deducts (or collects) at the time of a payment or transaction and deposits with the FBR. Examples are tax on bank profit, dividends, contract payments, property transactions and cash withdrawals.",
  },
  {
    q: "Why is the non-filer rate higher?",
    a: "For most sections the non-filer rate (for people not on the Active Taxpayers List) is double the filer rate. Vehicle registration tax is tripled, and a few sections such as property (236C and 236K) have their own fixed non-filer rates. Being on the ATL is the simplest way to pay less.",
  },
  {
    q: "Is withholding tax final or adjustable?",
    a: "It depends on the section. Some deductions, such as dividends, are a final tax. Many others are adjustable, which means you can claim them against your final tax liability when you file your return. Check the section that applies to you.",
  },
  {
    q: "How do I check if I am on the Active Taxpayers List?",
    a: "Send an SMS in the format ATL followed by your 13-digit CNIC (without dashes) to 9966, or use the ATL status check on the FBR website. See our guide: ATL status check Pakistan.",
  },
  {
    q: "How can I become a filer?",
    a: "Register on FBR IRIS, file your income tax return, and your name is added to the ATL after your return is processed. See our guides on how to become a filer and how to register on FBR IRIS.",
  },
  {
    q: "Does this calculator cover salary, rent and vehicle tax?",
    a: "No. Salary tax uses progressive slabs, so use our salary and monthly tax calculators. Rent (section 155) and vehicle tax (231B, 234) depend on slabs, engine size or value, so they are not included here. They are in the FBR rate card.",
  },
];

export default function WithholdingTaxCalculatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-green-950 pt-10 pb-16 px-4 rounded-3xl text-gray-200">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-center text-yellow-300">
          🧾 Withholding Tax Calculator Pakistan 2026-27
        </h1>
        <p className="text-center text-gray-300 mb-2">
          Pick the payment type, choose filer or non-filer, and enter the amount.
          Rates follow the FBR Withholding Tax Rate Card updated up to 30 June 2026
          (Finance Act 2026).
        </p>
        <p className="text-center text-sm text-yellow-200 mb-8">
          Last updated December 2026
        </p>

        <WithholdingTaxCalculator />

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">
            Withholding tax rates 2026-27 (filer vs non-filer)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-yellow-400/40">
            <table className="w-full text-sm text-left">
              <thead className="bg-green-950/70 text-yellow-200">
                <tr>
                  <th className="p-3">Section</th>
                  <th className="p-3">Payment / transaction</th>
                  <th className="p-3">Filer</th>
                  <th className="p-3">Non-filer</th>
                </tr>
              </thead>
              <tbody>
                {RATES.map((r, i) => (
                  <tr key={i} className="border-t border-yellow-400/20 bg-green-900/40">
                    <td className="p-3 whitespace-nowrap">{r.section}</td>
                    <td className="p-3">{r.item}</td>
                    <td className="p-3 whitespace-nowrap">{r.filer}</td>
                    <td className="p-3 whitespace-nowrap">{r.nonFiler}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Source: FBR Withholding Income Tax Rate Card, updated up to 30 June 2026
            as per Finance Act 2026. The rate for profit on other debt such as
            National Savings certificates is reported at 15% / 30% and should be
            confirmed with your bank or the National Savings centre. The cash
            withdrawal tax is reported to apply on withdrawals above Rs 50,000 per day.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">Worked examples</h2>
          <div className="space-y-4">
            <div className="bg-green-900/50 border border-yellow-400/30 rounded-2xl p-5">
              <h3 className="font-semibold text-yellow-200 mb-2">
                Example 1: Bank profit of Rs 100,000
              </h3>
              <p>Filer (20%): Rs 20,000 tax, Rs 80,000 received.</p>
              <p>Non-filer (40%): Rs 40,000 tax, Rs 60,000 received.</p>
            </div>
            <div className="bg-green-900/50 border border-yellow-400/30 rounded-2xl p-5">
              <h3 className="font-semibold text-yellow-200 mb-2">
                Example 2: Selling a property for Rs 20,000,000
              </h3>
              <p>Filer seller (2.75%): Rs 550,000.</p>
              <p>Non-filer seller (11.5%): Rs 2,300,000.</p>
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
          <p className="mt-4 text-sm text-gray-300">
            Related guides:{" "}
            <a className="text-yellow-300 underline" href="/atl-status-check-pakistan">
              ATL status check Pakistan
            </a>
            ,{" "}
            <a className="text-yellow-300 underline" href="/how-to-become-a-filer">
              how to become a filer
            </a>
            ,{" "}
            <a className="text-yellow-300 underline" href="/how-to-register-on-fbr-iris">
              how to register on FBR IRIS
            </a>
            .
          </p>
        </section>

        <p className="mt-10 text-xs text-gray-400 text-center">
          Disclaimer: This calculator is for general information only and is not tax
          or legal advice. If any difference arises, the Income Tax Ordinance, 2001
          and the FBR notifications prevail. Please confirm your case with FBR or a
          qualified tax professional.
        </p>
      </div>
    </div>
  );
}
