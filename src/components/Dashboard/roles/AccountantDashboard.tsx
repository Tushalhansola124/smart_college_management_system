"use client";

import { Wallet, AlertTriangle } from "lucide-react";

const PLACEHOLDER_CARDS = [
  { label: "Total Fees" },
  { label: "Paid Fees" },
  { label: "Pending Fees" },
  { label: "Fee Collection" },
];

export function AccountantDashboard() {
  return (
    <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
          <Wallet className="h-5 w-5" strokeWidth={2.25} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Accountant Dashboard</h1>
          <p className="text-sm text-slate-500">Fee collection and payment analytics.</p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600" />
        <p className="text-sm text-amber-800">
          No fee/accounting API is configured yet. This layout is ready to connect to a real endpoint —
          the cards below are placeholders, not live data.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {PLACEHOLDER_CARDS.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-center shadow-sm"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{card.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-300">—</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
          <Wallet className="h-5 w-5" strokeWidth={2.25} />
        </div>
        <p className="text-sm font-semibold text-slate-900">Student fee records & payment analytics</p>
        <p className="max-w-sm text-sm text-slate-500">
          This section will populate once a fee management backend API is available.
        </p>
      </div>
    </div>
  );
}