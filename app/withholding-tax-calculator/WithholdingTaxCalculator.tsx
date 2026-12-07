"use client";
import { useState } from "react";

type Tier = { upTo: number; nonFiler: number };

type Category = {
  id: string;
  group: string;
  label: string;
  section: string;
  filer: number;
  nonFiler: number;
  mode: "deduct" | "collect";
  tiers?: Tier[];
  note?: string;
};

type Result = {
  label: string;
  section: string;
  mode: "deduct" | "collect";
  isFiler: boolean;
  rate: number;
  amount: number;
  tax: number;
  filerTax: number;
  nonFilerTax: number;
};

const CATEGORIES: Category[] = [
  // Profit, dividends and prizes
  { id: "bank-profit", group: "Profit, dividends and prizes", label: "Bank profit / deposit yield", section: "151", filer: 20, nonFiler: 40, mode: "deduct" },
  { id: "other-profit", group: "Profit, dividends and prizes", label: "Profit on other debt (e.g. National Savings certificates)", section: "151", filer: 15, nonFiler: 30, mode: "deduct", note: "Reported rate: FBR lists 15% / 30% for profit on debt in cases other than banks and government securities held by companies." },
  { id: "dividend", group: "Profit, dividends and prizes", label: "Dividend (general companies, REIT)", section: "150", filer: 15, nonFiler: 30, mode: "deduct" },
  { id: "prize-bond", group: "Profit, dividends and prizes", label: "Prize bond / crossword puzzle prize", section: "156", filer: 15, nonFiler: 30, mode: "deduct" },
  { id: "lottery", group: "Profit, dividends and prizes", label: "Lottery, raffle, quiz or sales-promotion prize", section: "156", filer: 20, nonFiler: 40, mode: "deduct" },

  // Business payments
  { id: "goods-company", group: "Business payments", label: "Sale of goods: supplier is a company", section: "153(1)(a)", filer: 5, nonFiler: 10, mode: "deduct" },
  { id: "goods-other", group: "Business payments", label: "Sale of goods: supplier is an individual / AOP", section: "153(1)(a)", filer: 5.5, nonFiler: 11, mode: "deduct" },
  { id: "services-general", group: "Business payments", label: "Services (general)", section: "153(1)(b)", filer: 14, nonFiler: 28, mode: "deduct" },
  { id: "services-it", group: "Business payments", label: "IT and IT-enabled services", section: "153(1)(b)", filer: 4, nonFiler: 8, mode: "deduct" },
  { id: "services-prof", group: "Business payments", label: "Independent professionals (doctor, lawyer, architect, accountant, software developer)", section: "153(1)(b)", filer: 15, nonFiler: 30, mode: "deduct" },
  { id: "contract-company", group: "Business payments", label: "Contract execution: company", section: "153(1)(c)", filer: 7.5, nonFiler: 15, mode: "deduct" },
  { id: "contract-other", group: "Business payments", label: "Contract execution: any other case", section: "153(1)(c)", filer: 8, nonFiler: 16, mode: "deduct" },
  { id: "brokerage", group: "Business payments", label: "Brokerage and commission (general)", section: "233", filer: 12, nonFiler: 24, mode: "deduct" },
  { id: "advertising-agent", group: "Business payments", label: "Commission to advertising agents", section: "233", filer: 10, nonFiler: 20, mode: "deduct" },

  // Online and export income
  { id: "export-it", group: "Online and export income", label: "Export of IT services (PSEB-registered)", section: "154A", filer: 0.25, nonFiler: 0.25, mode: "deduct", note: "FBR shows one rate (0.25%) for filers and non-filers." },
  { id: "export-other", group: "Online and export income", label: "Export of other services", section: "154A", filer: 1, nonFiler: 1, mode: "deduct", note: "FBR shows one rate (1%) for filers and non-filers." },
  { id: "social-media", group: "Online and export income", label: "Social media creator / influencer revenue", section: "154B", filer: 5, nonFiler: 10, mode: "deduct" },
  { id: "ecommerce", group: "Online and export income", label: "Digitally ordered goods/services (payment intermediary)", section: "153(2A)", filer: 1, nonFiler: 2, mode: "deduct" },

  // Property
  { id: "property-sell", group: "Property", label: "Property sale (seller pays)", section: "236C", filer: 2.75, nonFiler: 11.5, mode: "collect" },
  {
    id: "property-buy", group: "Property", label: "Property purchase (buyer pays)", section: "236K", filer: 1.25, nonFiler: 10.5, mode: "collect",
    tiers: [
      { upTo: 50000000, nonFiler: 10.5 },
      { upTo: 100000000, nonFiler: 14.5 },
      { upTo: Infinity, nonFiler: 18.5 },
    ],
    note: "Filer: 1.25%. Non-filer: 10.5% up to Rs 50 million, 14.5% from Rs 50 to 100 million, 18.5% above Rs 100 million (on fair market value).",
  },

  // Other
  { id: "foreign-card", group: "Other", label: "Amount sent abroad through credit/debit/prepaid card", section: "236Y", filer: 0.5, nonFiler: 1, mode: "collect" },
  { id: "mobile-internet", group: "Other", label: "Mobile, internet and prepaid card bill", section: "236", filer: 15, nonFiler: 15, mode: "collect", note: "FBR shows one rate (15%) for filers and non-filers." },
];

const GROUPS = Array.from(new Set(CATEGORIES.map((c) => c.group)));

const fmt = (n: number) => n.toLocaleString("en-PK", { maximumFractionDigits: 0 });

function getRate(cat: Category, amount: number, isFiler: boolean): number {
  if (isFiler) return cat.filer;
  if (cat.tiers) {
    const tier = cat.tiers.find((t) => amount <= t.upTo) ?? cat.tiers[cat.tiers.length - 1];
    return tier.nonFiler;
  }
  return cat.nonFiler;
}

export default function WithholdingTaxCalculator() {
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id);
  const [isFiler, setIsFiler] = useState(true);
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const selected = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const calculate = () => {
    const value = Number(amount);
    if (!amount || !isFinite(value) || value <= 0) {
      setError("Please enter a valid amount greater than zero.");
      setResult(null);
      return;
    }
    setError("");
    const rate = getRate(selected, value, isFiler);
    const filerRate = getRate(selected, value, true);
    const nonFilerRate = getRate(selected, value, false);
    setResult({
      label: selected.label,
      section: selected.section,
      mode: selected.mode,
      isFiler,
      rate,
      amount: value,
      tax: Math.round((value * rate) / 100),
      filerTax: Math.round((value * filerRate) / 100),
      nonFilerTax: Math.round((value * nonFilerRate) / 100),
    });
  };

  const inputClass =
    "w-full p-3 rounded-xl bg-green-950/60 border border-yellow-400/50 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400";

  return (
    <div className="w-full max-w-3xl mx-auto bg-green-900/60 backdrop-blur-xl border border-yellow-400 shadow-[0_0_25px_rgba(250,204,21,0.3)] rounded-3xl p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-6 text-center text-yellow-300">
        Calculate Withholding Tax
      </h2>

      <label className="block text-sm text-yellow-200 mb-2" htmlFor="wht-category">
        Payment / transaction type
      </label>
      <select
        id="wht-category"
        value={categoryId}
        onChange={(e) => {
          setCategoryId(e.target.value);
          setResult(null);
        }}
        className={inputClass + " mb-2"}
      >
        {GROUPS.map((g) => (
          <optgroup key={g} label={g} className="bg-green-950 text-white">
            {CATEGORIES.filter((c) => c.group === g).map((c) => (
              <option key={c.id} value={c.id} className="bg-green-950 text-white">
                {c.label} (Sec {c.section})
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {selected.note && (
        <p className="text-xs text-yellow-100/80 mb-4">{selected.note}</p>
      )}

      <p className="text-sm text-yellow-200 mt-4 mb-2">Taxpayer status</p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          type="button"
          onClick={() => {
            setIsFiler(true);
            setResult(null);
          }}
          className={
            "py-3 rounded-xl font-semibold border transition " +
            (isFiler
              ? "bg-yellow-400 text-green-950 border-yellow-300"
              : "bg-green-950/60 text-gray-200 border-yellow-400/40")
          }
        >
          Filer (ATL)
        </button>
        <button
          type="button"
          onClick={() => {
            setIsFiler(false);
            setResult(null);
          }}
          className={
            "py-3 rounded-xl font-semibold border transition " +
            (!isFiler
              ? "bg-yellow-400 text-green-950 border-yellow-300"
              : "bg-green-950/60 text-gray-200 border-yellow-400/40")
          }
        >
          Non-filer
        </button>
      </div>

      <label className="block text-sm text-yellow-200 mb-2" htmlFor="wht-amount">
        {selected.mode === "deduct"
          ? "Gross payment amount (PKR)"
          : "Transaction amount / value (PKR)"}
      </label>
      <input
        id="wht-amount"
        type="number"
        min="0"
        placeholder="Enter amount in PKR"
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
          setResult(null);
        }}
        className={inputClass + " mb-4"}
      />

      {error && <p className="text-red-300 text-sm mb-3">{error}</p>}

      <button
        type="button"
        onClick={calculate}
        className="w-full bg-gradient-to-r from-emerald-500 to-green-600 py-4 rounded-2xl font-bold text-white shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
      >
        Calculate Withholding Tax
      </button>

      {result && (
        <div className="mt-6 bg-green-950/40 border border-yellow-400 rounded-2xl p-6 text-gray-200 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
          <p className="text-sm text-yellow-200 mb-1">
            {result.label} (Sec {result.section}), {result.isFiler ? "Filer" : "Non-filer"}
          </p>
          <p className="text-lg font-semibold">Rate applied: {result.rate}%</p>
          <p className="text-2xl font-bold text-yellow-300 mt-2">
            Withholding Tax: Rs {fmt(result.tax)}
          </p>
          <p className="mt-2">
            {result.mode === "deduct"
              ? "Net amount after deduction: Rs " + fmt(result.amount - result.tax)
              : "Total including tax: Rs " + fmt(result.amount + result.tax)}
          </p>
          <div className="mt-4 pt-4 border-t border-yellow-400/30 text-sm">
            <p>Filer: Rs {fmt(result.filerTax)}</p>
            <p>Non-filer: Rs {fmt(result.nonFilerTax)}</p>
            <p className="mt-1 text-yellow-100/80">
              {result.nonFilerTax > result.filerTax
                ? "Non-filer pays Rs " + fmt(result.nonFilerTax - result.filerTax) + " more on this amount."
                : "Filer and non-filer rates are the same for this category."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
