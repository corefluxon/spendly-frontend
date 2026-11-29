"use client";

import { useCallback, useEffect, useState } from "react";
import { Transaction, TransactionType, Summary } from "@/types/transaction";
import {
  fetchTransactions,
  fetchSummary,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "@/lib/api";
import { SummaryCards } from "./SummaryCards";
import { TransactionFilters } from "./TransactionFilters";
import { TransactionTable } from "./TransactionTable";
import { EmptyState } from "./EmptyState";
import { TransactionForm } from "./TransactionForm";
import { ConfirmDialog } from "./ConfirmDialog";

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary>({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
  });
  const [typeFilter, setTypeFilter] = useState<TransactionType | "ALL">("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleting, setDeleting] = useState<Transaction | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [txs, sum] = await Promise.all([
        fetchTransactions({
          type: typeFilter,
          category: categoryFilter,
        }),
        fetchSummary({
          type: typeFilter,
          category: categoryFilter,
        }),
      ]);
      setTransactions(txs);
      setSummary(sum);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [typeFilter, categoryFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const hasFilters = typeFilter !== "ALL" || categoryFilter !== "ALL";

  function handleAdd() {
    setEditing(null);
    setShowForm(true);
  }

  function handleEdit(tx: Transaction) {
    setEditing(tx);
    setShowForm(true);
  }

  async function handleSave(
    data: Omit<Transaction, "id" | "createdAt" | "updatedAt">
  ) {
    setIsSaving(true);
    setError(null);
    try {
      if (editing) {
        await updateTransaction(editing.id, data);
      } else {
        await createTransaction(data);
      }
      setShowForm(false);
      setEditing(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleting) return;
    setIsSaving(true);
    setError(null);
    try {
      await deleteTransaction(deleting.id);
      setDeleting(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setIsSaving(false);
    }
  }

  function clearFilters() {
    setTypeFilter("ALL");
    setCategoryFilter("ALL");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Spendly
            </span>
            <span className="hidden text-sm text-slate-400 sm:inline">
              Dashboard
            </span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          >
            + Add transaction
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
            <button
              type="button"
              onClick={loadData}
              className="ml-3 font-medium underline"
            >
              Retry
            </button>
          </div>
        )}

        <SummaryCards summary={summary} />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Transactions
          </h2>
          <TransactionFilters
            typeFilter={typeFilter}
            categoryFilter={categoryFilter}
            onTypeChange={setTypeFilter}
            onCategoryChange={setCategoryFilter}
            onClear={clearFilters}
          />
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center text-slate-500">
            Loading transactions…
          </div>
        ) : transactions.length === 0 ? (
          <EmptyState
            hasFilters={hasFilters}
            onAdd={handleAdd}
            onClearFilters={clearFilters}
          />
        ) : (
          <TransactionTable
            transactions={transactions}
            onEdit={handleEdit}
            onDelete={setDeleting}
          />
        )}
      </main>

      {showForm && (
        <TransactionForm
          transaction={editing}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
          isSaving={isSaving}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete transaction"
          message={`Are you sure you want to delete “${deleting.title}”? This cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleting(null)}
          isLoading={isSaving}
        />
      )}
    </div>
  );
}
