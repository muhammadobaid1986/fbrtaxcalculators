"use client";

import { useState } from "react";

type Result = {
  gain: number;
  tax: number;
  kind: "exact" | "minimum" | "maximum";
};

export default function CapitalGainCalculator() {
  const [saleValue, setSaleValue] = useState("");
  const [purchaseValue, setPurchaseValue] = useState("");
  const [acquired, setAcquired] = useState("after");
  const [status, setStatus] = useState("filer");
  const [result, setResult] = useState<Result | null>(null);

  const calculateCGT = () => {
    const sale = Number(saleValue);
    const purchase = Number(purchaseValue);

    if (!sale || !purchase) {
      setResult(null);
      return;
    }

    const gain = sale - purchase;

    if (gain <= 0) {
      setResult({ gain, tax: 0, kind: "exact" });
      return;
    }

    const tax = gain * 0.15;

    let kind: Result["kind"] = "exact";
    if (status === "nonfiler") kind = "minimum";
    else if (acquired === "before") kind = "maximum";

    setResult({ gain, tax, kind });
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-3xl bg-green-900/60 backdrop-blur-xl border border-green-400/40 rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-green-300 mb-4 text-center">
          🏠 Capital Gain Tax Calculator Pakistan 2026-27
        </h1>

        <p className="text-gray-200 mb-6 text-center">
          Estimate capital gain tax on the sale of property under Section 37(1A).
        </p>

        <div className="space-y-5">
          <div>
            <label className="block text-gray-200 mb-2">Sale Value (PKR)</label>
            <input
              type="number"
              value={saleValue}
              onChange={(e) => setSaleValue(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-800 border border-green-500/30 text-white"
              placeholder="Enter sale value"
            />
          </div>

          <div>
            <label className="block text-gray-200 mb-2">
              Purchase Cost (PKR)
            </label>
            <input
              type="number"
              value={purchaseValue}
              onChange={(e) => setPurchaseValue(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-800 border border-green-500/30 text-white"
              placeholder="Enter purchase cost"
            />
          </div>

          <div>
            <label className="block text-gray-200 mb-2">
              When Was the Property Acquired?
            </label>
            <select
              value={acquired}
              onChange={(e) => setAcquired(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-800 border border-green-500/30 text-white"
            >
              <option value="after">On or after 1 July 2024</option>
              <option value="before">Before 1 July 2024</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-200 mb-2">Tax Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-800 border border-green-500/30 text-white"
            >
              <option value="filer">Filer</option>
              <option value="nonfiler">Non-Filer</option>
            </select>
          </div>

          <button
            onClick={calculateCGT}
            className="w-full bg-green-600 py-3 rounded-xl text-white font-bold"
          >
            Calculate CGT
          </button>

          {result !== null && (
            <div className="mt-6 bg-green-950/40 p-6 rounded-2xl border border-green-400/40 space-y-3">
              <p className="text-gray-200">
                Capital Gain: Rs {result.gain.toLocaleString()}
              </p>

              {result.gain <= 0 ? (
                <p className="text-green-300 font-semibold">
                  There is no capital gain, so no capital gain tax applies.
                </p>
              ) : (
                <>
                  <p className="text-gray-200">Rate Applied: 15%</p>

                  <div className="text-center mt-4">
                    <p className="text-lg text-gray-300">
                      {result.kind === "exact" && "Estimated Capital Gain Tax"}
                      {result.kind === "minimum" &&
                        "Estimated Capital Gain Tax (at least)"}
                      {result.kind === "maximum" &&
                        "Estimated Capital Gain Tax (at most)"}
                    </p>
                    <p className="text-3xl font-bold text-green-400">
                      Rs {Math.round(result.tax).toLocaleString()}
                    </p>
                  </div>

                  {result.kind === "minimum" && (
                    <p className="text-yellow-300 text-sm">
                      Non-filers are reported to pay normal slab rates with a 15%
                      minimum, so the actual tax can be higher than this.
                    </p>
                  )}

                  {result.kind === "maximum" && (
                    <p className="text-yellow-300 text-sm">
                      For property acquired before 1 July 2024 the rate falls the
                      longer the property was held, and the table differs for
                      plots, constructed property and flats. Your actual tax can
                      be lower than this.
                    </p>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
