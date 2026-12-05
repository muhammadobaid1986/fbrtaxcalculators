"use client";

import { taxData } from "../lib/tax";

export default function TaxComparison() {
  const years = Object.keys(taxData).reverse();

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gradient-to-b from-white to-gray-50 rounded-3xl shadow-xl border border-gray-100">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Pakistan Income Tax Slab Comparison (2021-22 to 2026-27)
      </h1>

      <p className="text-gray-600 mb-8 text-center">
        Salaried income tax slabs for each tax year, with the latest year first.
        Fixed tax is the tax already due on all the lower slabs.
      </p>

      {years.map((year) => (
        <div
          key={year}
          className="mb-10 border rounded-2xl overflow-hidden hover:shadow-lg transition duration-300"
        >
          <div className="bg-gray-100 p-4 font-bold">Tax Year {year}</div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="p-4 border-r">Annual Income Range</th>
                  <th className="p-4 border-r">Rate</th>
                  <th className="p-4">Fixed Tax</th>
                </tr>
              </thead>
              <tbody>
                {taxData[year].map((slab, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-green-50 transition duration-300"
                  >
                    <td className="p-4 border-r">
                      {slab.max === Infinity
                        ? `Above Rs ${slab.min.toLocaleString()}`
                        : `Rs ${slab.min.toLocaleString()} - Rs ${slab.max.toLocaleString()}`}
                    </td>
                    <td className="p-4 border-r font-bold">
                      {(slab.rate * 100).toFixed(2).replace(".00", "")}%
                    </td>
                    <td className="p-4">Rs {slab.fixed.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <div className="mt-16 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-2 text-center">
          Visual Tax Rate Comparison (2026-27)
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          The bar length is scaled so that the top rate of 35% is a full bar.
        </p>

        <div className="space-y-4">
          {taxData["2026-27"].map((slab, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>
                  {slab.max === Infinity
                    ? `Above Rs ${slab.min.toLocaleString()}`
                    : `Rs ${slab.min.toLocaleString()} - Rs ${slab.max.toLocaleString()}`}
                </span>
                <span>{(slab.rate * 100).toFixed(2).replace(".00", "")}%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-600 h-3 rounded-full"
                  style={{ width: `${(slab.rate / 0.35) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
