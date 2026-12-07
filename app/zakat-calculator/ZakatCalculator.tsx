"use client";
import { useState } from "react";

const NOTIFIED_NISAB = 503529; // Government notified nisab, February 2026
const SILVER_NISAB_TOLA = 52.5;
const GOLD_NISAB_TOLA = 7.5;
const ZAKAT_RATE = 0.025;

type NisabMode = "notified" | "silver" | "gold";

type Result = {
  assets: number;
  debts: number;
  net: number;
  nisab: number;
  nisabLabel: string;
  due: boolean;
  zakat: number;
};

const MODES: { id: NisabMode; title: string; desc: string }[] = [
  { id: "notified", title: "Government nisab", desc: "Rs 503,529 (notified Feb 2026)" },
  { id: "silver", title: "Silver nisab", desc: "52.5 tola at today's silver rate" },
  { id: "gold", title: "Gold nisab", desc: "7.5 tola at today's gold rate" },
];

const toNumber = (v: string) => {
  const n = Number(v);
  return isFinite(n) && n > 0 ? n : 0;
};

const fmt = (n: number) => n.toLocaleString("en-PK", { maximumFractionDigits: 0 });

const inputClass =
  "w-full p-3 rounded-xl bg-green-950/60 border border-yellow-400/50 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400";

function Field(props: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="block text-sm text-yellow-200 mb-1">
        {props.label}
      </label>
      <input
        id={props.id}
        type="number"
        min="0"
        placeholder="0"
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

export default function ZakatCalculator() {
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [silver, setSilver] = useState("");
  const [business, setBusiness] = useState("");
  const [debt, setDebt] = useState("");
  const [mode, setMode] = useState<NisabMode>("notified");
  const [rate, setRate] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const edit = (setter: (v: string) => void) => (v: string) => {
    setter(v);
    setResult(null);
  };

  const fail = (msg: string) => {
    setError(msg);
    setResult(null);
  };

  const calculate = () => {
    const assets =
      toNumber(cash) + toNumber(gold) + toNumber(silver) + toNumber(business);
    const debts = toNumber(debt);

    if (assets <= 0) {
      fail("Please enter at least one asset amount.");
      return;
    }

    let nisab = NOTIFIED_NISAB;
    let nisabLabel = "Government notified nisab";

    if (mode === "silver" || mode === "gold") {
      const r = toNumber(rate);
      if (r <= 0) {
        fail("Please enter today's price per tola for the nisab you selected.");
        return;
      }
      if (mode === "silver") {
        nisab = SILVER_NISAB_TOLA * r;
        nisabLabel = "Silver nisab (52.5 tola)";
      } else {
        nisab = GOLD_NISAB_TOLA * r;
        nisabLabel = "Gold nisab (7.5 tola)";
      }
    }

    nisab = Math.round(nisab);
    const net = Math.max(assets - debts, 0);
    const due = net >= nisab;

    setError("");
    setResult({
      assets,
      debts,
      net,
      nisab,
      nisabLabel,
      due,
      zakat: due ? Math.round(net * ZAKAT_RATE) : 0,
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-green-900/60 backdrop-blur-xl border border-yellow-400 rounded-3xl shadow-[0_0_25px_rgba(250,204,21,0.4)] p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-6 text-center text-yellow-300">
        Calculate Your Zakat
      </h2>

      <p className="text-sm text-yellow-200 mb-2">Choose the nisab to compare with</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setResult(null);
              setError("");
            }}
            className={
              "p-3 rounded-xl border text-left transition " +
              (mode === m.id
                ? "bg-yellow-400 text-green-950 border-yellow-300"
                : "bg-green-950/60 text-gray-200 border-yellow-400/40")
            }
          >
            <span className="block font-semibold">{m.title}</span>
            <span className="block text-xs">{m.desc}</span>
          </button>
        ))}
      </div>

      {mode !== "notified" && (
        <div className="mb-4">
          <Field
            id="zakat-rate"
            label={
              mode === "silver"
                ? "Today's silver price per tola (PKR)"
                : "Today's gold price per tola (PKR)"
            }
            value={rate}
            onChange={edit(setRate)}
          />
        </div>
      )}

      <div className="space-y-4">
        <Field id="zakat-cash" label="Cash in hand and in bank (PKR)" value={cash} onChange={edit(setCash)} />
        <Field id="zakat-gold" label="Gold value (PKR)" value={gold} onChange={edit(setGold)} />
        <Field id="zakat-silver" label="Silver value (PKR)" value={silver} onChange={edit(setSilver)} />
        <Field id="zakat-business" label="Business stock and trade assets (PKR)" value={business} onChange={edit(setBusiness)} />
        <Field id="zakat-debt" label="Debts and loans you must repay (PKR)" value={debt} onChange={edit(setDebt)} />

        {error && <p className="text-red-300 text-sm">{error}</p>}

        <button
          type="button"
          onClick={calculate}
          className="w-full bg-gradient-to-r from-emerald-500 to-green-600 py-4 rounded-2xl font-bold text-white shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
        >
          Calculate Zakat
        </button>
      </div>

      {result && (
        <div className="mt-6 bg-green-950/40 border border-yellow-400 rounded-2xl p-6 text-gray-200 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
          <p>Total assets: Rs {fmt(result.assets)}</p>
          <p>Debts: Rs {fmt(result.debts)}</p>
          <p className="font-semibold">Net zakatable wealth: Rs {fmt(result.net)}</p>
          <p className="text-sm text-yellow-100/80 mt-1">
            {result.nisabLabel}: Rs {fmt(result.nisab)}
          </p>

          {result.due ? (
            <p className="text-2xl font-bold text-yellow-300 mt-4">
              Zakat payable: Rs {fmt(result.zakat)}
            </p>
          ) : (
            <p className="text-lg font-semibold text-red-300 mt-4">
              Your net wealth is below the nisab, so zakat is not due.
            </p>
          )}
          <p className="text-xs text-gray-400 mt-3">
            Zakat is due only on wealth you have held for a full lunar year.
          </p>
        </div>
      )}
    </div>
  );
}
