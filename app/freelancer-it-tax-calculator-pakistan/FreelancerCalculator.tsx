"use client";

import { useState } from "react";

type Band = { min: number; max: number; fixed: number; rate: number };

// Business individuals and AOPs (non-salaried), Tax Year 2027
const businessSlabs: Band[] = [
  { min: 0, max: 600000, fixed: 0, rate: 0 },
  { min: 600000, max: 1200000, fixed: 0, rate: 0.15 },
  { min: 1200000, max: 1600000, fixed: 90000, rate: 0.2 },
  { min: 1600000, max: 3200000, fixed: 170000, rate: 0.3 },
  { min: 3200000, max: 5600000, fixed: 650000, rate: 0.4 },
  { min: 5600000, max: Infinity, fixed: 1610000, rate: 0.45 },
];

export default function FreelancerITTaxCalculator() {
  const [amount, setAmount] = useState("");
  const [regime, setRegime] = useState("it_export");

  const [tax, setTax] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);
  const [slab, setSlab] = useState<Band | null>(null);

  const calculateTax = () => {
    const value = Number(amount);
    if (!value || value <= 0) {
      setTax(null);
      return;
    }

    if (regime === "it_export") {
      setRate(0.0025);
      setSlab(null);
      setTax(value * 0.0025);
      return;
    }

    if (regime === "other_export") {
      setRate(0.01);
      setSlab(null);
      setTax(value * 0.01);
      return;
    }

    const band = businessSlabs.find((b) => value > b.min && value <= b.max);
    if (!band) {
      setTax(0);
      setRate(null);
      setSlab(null);
      return;
    }

    setSlab(band);
    setRate(null);
    setTax(band.fixed + (value - band.min) * band.rate);
  };

  const regimeLabel =
    regime === "it_export"
      ? "IT exports, PSEB-registered (0.25%)"
      : regime === "other_export"
      ? "Other exported services or not PSEB-registered (1%)"
      : "Normal slabs for business individuals";

  return (
    <div className="bg-gradient-to-br from-green-900 via-emerald-900 to-green-950 pt-10 pb-10 px-4 flex justify-center rounded-3xl">
      <div className="w-full max-w-3xl bg-green-900/60 backdrop-blur-xl border border-green-400/40 rounded-3xl shadow-xl pt-6 pb-8 px-8">
        <h1 className="text-3xl font-bold text-green-300 mb-4">
          💻 Freelancer & IT Tax Calculator Pakistan 2026-27
        </h1>

        <p className="text-gray-200 mb-6">
          Estimate tax for freelancers and IT exporters under the export rates or
          the normal slabs for business individuals.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 font-semibold text-white">
              Tax Regime
            </label>
            <select
              value={regime}
              onChange={(e) => {
                setRegime(e.target.value);
                setTax(null);
              }}
              className="w-full p-3 rounded-xl bg-green-950/60 border border-green-500/30 text-white"
            >
              <option value="it_export">IT exports, PSEB-registered (0.25%)</option>
              <option value="other_export">
                Other exported services or not PSEB-registered (1%)
              </option>
              <option value="normal">Normal slabs for business individuals</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-white">
              Annual Amount (PKR)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 rounded-xl bg-green-950/60 border border-green-500/30 text-white"
              placeholder="Enter annual amount"
            />
            <p className="text-green-200 text-sm mt-2">
              For the 0.25% and 1% regimes enter your total export receipts. For
              the normal slabs enter your taxable income, which is profit after
              allowed expenses.
            </p>
          </div>

          <button
            onClick={calculateTax}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 py-3 rounded-xl font-bold text-lg text-white"
          >
            Calculate Tax
          </button>

          {tax !== null && (
            <div className="mt-8 bg-green-950/40 border border-green-400/40 p-8 rounded-2xl space-y-4">
              <h2 className="text-green-300 font-semibold text-lg">
                Tax Breakdown
              </h2>

              <p className="text-gray-200">
                Annual Amount: Rs {Number(amount).toLocaleString()}
              </p>

              <p className="text-gray-200">Regime: {regimeLabel}</p>

              {rate !== null && (
                <p className="text-gray-200">
                  Rate Applied: {(rate * 100).toFixed(2)}%
                </p>
              )}

              {slab !== null && (
                <>
                  <p className="text-gray-200">
                    Slab: Rs {slab.min.toLocaleString()} to{" "}
                    {slab.max === Infinity
                      ? "above"
                      : `Rs ${slab.max.toLocaleString()}`}
                  </p>
                  <p className="text-gray-200">
                    Slab Rate: {Math.round(slab.rate * 1000) / 10}% with fixed tax
                    of Rs {slab.fixed.toLocaleString()}
                  </p>
                  {Number(amount) > 10000000 && (
                    <p className="text-yellow-300 text-sm">
                      Taxable income above Rs 10 million may also attract a 10%
                      surcharge on non-salaried individuals. It is not included
                      here.
                    </p>
                  )}
                </>
              )}

              <div className="mt-6 text-center">
                <p className="text-lg text-gray-300">Estimated Annual Tax</p>
                <p className="text-3xl font-bold text-green-400">
                  Rs {Math.round(tax).toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
