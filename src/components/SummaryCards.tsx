"use client";

import { Summary } from "@/types/transaction";
import { formatCurrency } from "@/lib/utils";

interface SummaryCardsProps {
  summary: Summary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Total Income</p>
        <p className="mt-1 text-2xl font-semibold text-emerald-600">
          {formatCurrency(summary.totalIncome)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Total Expenses</p>
        <p className="mt-1 text-2xl font-semibold text-rose-600">
          {formatCurrency(summary.totalExpenses)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Current Balance</p>
        <p
          className={`mt-1 text-2xl font-semibold ${
            summary.balance >= 0 ? "text-slate-900" : "text-rose-600"
          }`}
        >
          {formatCurrency(summary.balance)}
        </p>
      </div>
    </div>
  );
}
