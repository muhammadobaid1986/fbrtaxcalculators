"use client";

import { useState } from "react";
import {
  findTaxSlab,
  calculateSalaryTax,
  getEffectiveTaxRate,
} from "../lib/tax";

export default function TaxSlabFinder() {
  const [year, setYear] = useState("2026-27");
  const [salary, setSalary] = useState("");
  const [result, setResult] = useState<any>(null);
  const [taxResult, setTaxResult] = useState<any>(null);
  const [effectiveRate, setEffectiveRate] = useState<number | null>(null);

  const clearResults = () => {
    setResult(null);
    setTaxResult(null);
    setEffectiveRate(null);
  };

  const findSlab = () => {
    const monthlySalary = Number(salary);

    if (!monthlySalary) {
      clearResults();
      return;
    }

    const slab = findTaxSlab(monthlySalary, year);

    if (slab) {
      setResult(slab);
      setTaxResult(calculateSalaryTax(monthlySalary, year));
      setEffectiveRate(getEffectiveTaxRate(monthlySalary, year));
    } else {
      clearResults();
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 mt-10">
      <h1 className="text-4xl font-bold mb-4">
        Tax Slab Finder Pakistan
      </h1>

      <p className="text-gray-600 mb-8">
        Enter your monthly salary to instantly find your applicable FBR income tax slab.
      </p>

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Select Tax Year
      </label>

      <select
        value={year}
        onChange={(e) => {
          setYear(e.target.value);
          clearResults();
        }}
        className="w-full border p-4 rounded-xl mb-4 bg-white"
      >
        <option value="2026-27">Tax Year 2026-27</option>
        <option value="2025-26">Tax Year 2025-26</option>
        <option value="2024-25">Tax Year 2024-25</option>
      </select>

      <input
        type="number"
        placeholder="Enter Monthly Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
        className="w-full border p-4 rounded-xl mb-4"
      />

      <button
        onClick={findSlab}
        className="w-full bg-green-600 text-white p-4 rounded-xl font-bold"
      >
        Find My Tax Slab
      </button>

      {result && (
        <div className="mt-8 bg-green-50 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4">
            Your Tax Slab ({year})
          </h2>

          <p>
            <strong>Annual Income Starts From:</strong>{" "}
            Rs {result.min.toLocaleString()}
          </p>

          <p>
            <strong>Annual Income Ends At:</strong>{" "}
            {result.max === Infinity
              ? "Above"
              : `Rs ${result.max.toLocaleString()}`}
          </p>

          <p>
            <strong>Tax Rate:</strong> {Math.round(result.rate * 1000) / 10}%
          </p>

          <p>
            <strong>Fixed Tax:</strong>{" "}
            Rs {result.fixed.toLocaleString()}
          </p>

          {taxResult && (
            <>
              <hr className="my-6" />

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Annual Salary</span>
                  <span>Rs {taxResult.annualIncome.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span>Monthly Tax</span>
                  <span>Rs {taxResult.monthlyTax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span>Yearly Tax</span>
                  <span>Rs {taxResult.yearlyTax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between font-semibold text-green-700">
                  <span>Monthly Take Home</span>
                  <span>Rs {taxResult.monthlyTakeHome.toLocaleString()}</span>
                </div>

                <div className="flex justify-between font-semibold text-green-700">
                  <span>Yearly Take Home</span>
                  <span>Rs {taxResult.yearlyTakeHome.toLocaleString()}</span>
                </div>

                {effectiveRate !== null && (
                  <div className="flex justify-between font-bold text-blue-700">
                    <span>Effective Tax Rate</span>
                    <span>{effectiveRate.toFixed(2)}%</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Related Tools
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <a href="/" className="text-green-600">
              Income Tax Calculator
            </a>
          </li>

          <li>
            <a
              href="/monthly-tax-calculator-pakistan"
              className="text-green-600"
            >
              Monthly Tax Calculator
            </a>
          </li>

          <li>
            <a
              href="/salary-after-tax-calculator"
              className="text-green-600"
            >
              Salary After Tax Calculator
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
