"use client";

interface EmptyStateProps {
  hasFilters: boolean;
  onAdd: () => void;
  onClearFilters?: () => void;
}

export function EmptyState({
  hasFilters,
  onAdd,
  onClearFilters,
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      {hasFilters ? (
        <>
          <p className="text-lg font-medium text-slate-900">
            No matching transactions
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Try adjusting your filters or clear them to see all records.
          </p>
          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              Clear filters
            </button>
          )}
        </>
      ) : (
        <>
          <p className="text-lg font-medium text-slate-900">
            No transactions yet
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Add your first income or expense to start tracking your money.
          </p>
          <button
            type="button"
            onClick={onAdd}
            className="mt-6 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add transaction
          </button>
        </>
      )}
    </div>
  );
}
