"use client";

import { useState } from "react";

const FITMENT_SCENARIOS = [
  { factor: 1.92, label: "1.92× (Conservative scenario)" },
  { factor: 2.28, label: "2.28× (Mid-low scenario)" },
  { factor: 2.57, label: "2.57× (7th CPC baseline)" },
  { factor: 2.86, label: "2.86× (Higher scenario)" },
] as const;

const QUICK_BASIC_PAYS = [18000, 29200, 35400, 40000, 56100] as const;
const HRA_OPTIONS = [
  { pct: 0, label: "0% (No HRA)" },
  { pct: 10, label: "10% (Z Class)" },
  { pct: 20, label: "20% (Y Class)" },
  { pct: 30, label: "30% (X Class)" },
] as const;

const inr = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

function formatInr(amount: number): string {
  return `₹${inr.format(Math.round(amount))}`;
}

export default function PayCommissionCalculator() {
  const [basicPay, setBasicPay] = useState<number>(40000);
  const [daPercent, setDaPercent] = useState<number>(63);
  const [selectedFactor, setSelectedFactor] = useState<number>(2.57);
  const [hraPercent, setHraPercent] = useState<number>(0);

  const safeBasic = Number.isFinite(basicPay) && basicPay > 0 ? basicPay : 0;
  const safeDa = Number.isFinite(daPercent) && daPercent >= 0 ? daPercent : 0;

  const currentDaAmount = Math.round((safeBasic * safeDa) / 100);
  const currentHraAmount = Math.round((safeBasic * hraPercent) / 100);
  const currentGross = safeBasic + currentDaAmount + currentHraAmount;

  const activeNewBasic = Math.round(safeBasic * selectedFactor);
  const activeNewHra = Math.round((activeNewBasic * hraPercent) / 100);
  const activeEstimatedGross = activeNewBasic + activeNewHra; // DA resets to 0% at Pay Commission merger
  const activeMonthlyGain = activeEstimatedGross - currentGross;

  return (
    <div className="rounded-2xl border border-[#0F1530]/15 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1530]/10 pb-3">
        <div>
          <p className="text-sm font-bold text-[#0F1530]">
            8th Pay Commission Scenario Estimator (Client-Side)
          </p>
          <p className="text-xs text-[#1F2937]/80">
            DA 63% auto-filled (increased from 60% on 28 Oct 2026, effective 1 Jul 2026).
          </p>
        </div>
        <span className="rounded-full bg-[#FFF8EC] border border-[#0F1530]/20 px-3 py-1 text-xs font-bold text-[#0F1530]">
          Estimate Only
        </span>
      </div>

      {/* Inputs */}
      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-6 space-y-3 rounded-xl border border-[#0F1530]/10 bg-[#FFF8EC]/60 p-4">
          <div>
            <label
              htmlFor="current-basic-input"
              className="block text-xs font-bold uppercase tracking-wide text-[#0F1530]"
            >
              Current Basic Pay (₹)
            </label>
            <input
              id="current-basic-input"
              data-testid="basic-pay-input"
              type="number"
              min={1000}
              max={500000}
              step={100}
              value={basicPay}
              onChange={(e) => setBasicPay(Number(e.target.value))}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F1530]/25 bg-white px-3.5 text-lg font-extrabold text-[#0F1530]"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_BASIC_PAYS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setBasicPay(amt)}
                  className={`min-h-[44px] rounded-lg border px-2.5 text-xs font-bold ${
                    basicPay === amt
                      ? "border-[#0F1530] bg-[#C8F542] text-[#0F1530]"
                      : "border-[#0F1530]/20 bg-white text-[#0F1530]"
                  }`}
                >
                  {formatInr(amt)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label
                htmlFor="current-da-input"
                className="block text-xs font-bold text-[#0F1530]"
              >
                Current DA (%)
              </label>
              <input
                id="current-da-input"
                data-testid="da-percent-input"
                type="number"
                min={0}
                max={200}
                value={daPercent}
                onChange={(e) => setDaPercent(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#0F1530]/25 bg-white px-3 text-sm font-bold text-[#0F1530]"
              />
            </div>
            <div>
              <label
                htmlFor="hra-select"
                className="block text-xs font-bold text-[#0F1530]"
              >
                Optional HRA (%)
              </label>
              <select
                id="hra-select"
                data-testid="hra-select"
                value={hraPercent}
                onChange={(e) => setHraPercent(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#0F1530]/25 bg-white px-2.5 text-sm font-bold text-[#0F1530]"
              >
                {HRA_OPTIONS.map((opt) => (
                  <option key={opt.pct} value={opt.pct}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Highlighted Selected Scenario */}
        <div className="md:col-span-6 flex flex-col justify-between rounded-xl border border-[#0F1530]/15 bg-[#0F1530] p-4 text-white">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-[#C8F542]">
              Selected Fitment Scenario ({selectedFactor}× — Not Official)
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {FITMENT_SCENARIOS.map((sc) => {
                const active = selectedFactor === sc.factor;
                return (
                  <button
                    key={sc.factor}
                    type="button"
                    data-testid={`factor-btn-${sc.factor}`}
                    onClick={() => setSelectedFactor(sc.factor)}
                    className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-extrabold transition ${
                      active
                        ? "bg-[#C8F542] text-[#0F1530]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {sc.factor}× Scenario
                  </button>
                );
              })}
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-2.5 text-left">
            <div className="rounded-lg bg-white/10 p-3">
              <dt className="text-[11px] text-white/75">Current Basic + {safeDa}% DA</dt>
              <dd className="mt-0.5 text-base font-extrabold text-white" data-testid="current-gross">
                {formatInr(currentGross)}
              </dd>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <dt className="text-[11px] text-white/75">Est. New Basic ({selectedFactor}×)</dt>
              <dd className="mt-0.5 text-base font-extrabold text-[#C8F542]" data-testid="active-new-basic">
                {formatInr(activeNewBasic)}
              </dd>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <dt className="text-[11px] text-white/75">
                Est. Gross (0% DA{hraPercent > 0 ? ` + ${hraPercent}% HRA` : ""})
              </dt>
              <dd className="mt-0.5 text-base font-extrabold text-[#C8F542]" data-testid="active-est-gross">
                {formatInr(activeEstimatedGross)}
              </dd>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <dt className="text-[11px] text-white/75">Est. Monthly Difference</dt>
              <dd className="mt-0.5 text-base font-extrabold text-white">
                {activeMonthlyGain >= 0 ? `+${formatInr(activeMonthlyGain)}` : formatInr(activeMonthlyGain)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* All 4 Scenarios Comparison Table */}
      <div className="mt-6">
        <h2 className="text-base font-extrabold text-[#0F1530] sm:text-lg">
          All 4 Fitment Factor Scenarios at Basic Pay {formatInr(safeBasic)} (Estimate Only)
        </h2>
        <p className="mt-1 text-xs text-[#1F2937]">
          Formula: Estimated New Basic = Current Basic × Scenario Factor. At Pay Commission
          implementation, existing {safeDa}% DA merges into the new Basic (DA resets to 0%).
        </p>

        <div className="mt-3 overflow-x-auto">
          <table
            className="w-full border-collapse text-left text-sm"
            data-testid="scenarios-table"
          >
            <thead>
              <tr className="border-b border-[#0F1530]/15 bg-[#FFF8EC]">
                <th className="px-3 py-2.5 font-bold text-[#0F1530]">Scenario Factor</th>
                <th className="px-3 py-2.5 font-bold text-[#0F1530]">Est. New Basic</th>
                <th className="px-3 py-2.5 font-bold text-[#0F1530]">
                  Est. Gross {hraPercent > 0 ? `(incl. ${hraPercent}% HRA)` : "(0% DA Reset)"}
                </th>
                <th className="px-3 py-2.5 font-bold text-[#0F1530]">
                  Est. Gain vs {formatInr(currentGross)}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0F1530]/10">
              {FITMENT_SCENARIOS.map((sc) => {
                const newBasic = Math.round(safeBasic * sc.factor);
                const newHra = Math.round((newBasic * hraPercent) / 100);
                const estGross = newBasic + newHra;
                const gain = estGross - currentGross;
                const isSelected = selectedFactor === sc.factor;

                return (
                  <tr
                    key={sc.factor}
                    data-testid={`scenario-row-${sc.factor}`}
                    className={isSelected ? "bg-[#C8F542]/25 font-semibold" : "bg-white"}
                  >
                    <td className="px-3 py-2.5 font-bold text-[#0F1530]">{sc.label}</td>
                    <td className="px-3 py-2.5 font-bold text-[#0F1530]" data-testid={`new-basic-${sc.factor}`}>
                      {formatInr(newBasic)}
                    </td>
                    <td className="px-3 py-2.5 font-bold text-[#0F1530]" data-testid={`est-gross-${sc.factor}`}>
                      {formatInr(estGross)}
                    </td>
                    <td className="px-3 py-2.5 text-[#1F2937]">
                      {gain >= 0 ? `+${formatInr(gain)}` : formatInr(gain)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
