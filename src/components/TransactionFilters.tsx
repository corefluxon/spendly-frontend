"use client";

import { TransactionType, ALL_CATEGORIES } from "@/types/transaction";

interface TransactionFiltersProps {
  typeFilter: TransactionType | "ALL";
  categoryFilter: string;
  onTypeChange: (value: TransactionType | "ALL") => void;
  onCategoryChange: (value: string) => void;
  onClear: () => void;
}

export function TransactionFilters({
  typeFilter,
  categoryFilter,
  onTypeChange,
  onCategoryChange,
  onClear,
}: TransactionFiltersProps) {
  const hasFilters = typeFilter !== "ALL" || categoryFilter !== "ALL";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={typeFilter}
        onChange={(e) =>
          onTypeChange(e.target.value as TransactionType | "ALL")
        }
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="ALL">All types</option>
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
      </select>

      <select
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="ALL">All categories</option>
        {ALL_CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
