import { Transaction, Summary, TransactionType } from "@/types/transaction";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      message = data?.error?.message || data?.detail || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  // 204 No Content
  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export async function fetchTransactions(params?: {
  type?: TransactionType | "ALL";
  category?: string;
}): Promise<Transaction[]> {
  const search = new URLSearchParams();
  if (params?.type && params.type !== "ALL") {
    search.set("type", params.type);
  }
  if (params?.category && params.category !== "ALL") {
    search.set("category", params.category);
  }
  const query = search.toString() ? `?${search.toString()}` : "";
  return request<Transaction[]>(`/api/transactions${query}`);
}

export async function fetchSummary(params?: {
  type?: TransactionType | "ALL";
  category?: string;
}): Promise<Summary> {
  const search = new URLSearchParams();
  if (params?.type && params.type !== "ALL") {
    search.set("type", params.type);
  }
  if (params?.category && params.category !== "ALL") {
    search.set("category", params.category);
  }
  const query = search.toString() ? `?${search.toString()}` : "";

  const data = await request<{
    totalIncome: string;
    totalExpenses: string;
    balance: string;
  }>(`/api/transactions/summary${query}`);

  return {
    totalIncome: parseFloat(data.totalIncome),
    totalExpenses: parseFloat(data.totalExpenses),
    balance: parseFloat(data.balance),
  };
}

export async function createTransaction(
  payload: Omit<Transaction, "id" | "createdAt" | "updatedAt">
): Promise<Transaction> {
  return request<Transaction>("/api/transactions", {
    method: "POST",
    body: JSON.stringify({
      ...payload,
      amount: String(payload.amount),
    }),
  });
}

export async function updateTransaction(
  id: string,
  payload: Omit<Transaction, "id" | "createdAt" | "updatedAt">
): Promise<Transaction> {
  return request<Transaction>(`/api/transactions/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      ...payload,
      amount: String(payload.amount),
    }),
  });
}

export async function deleteTransaction(id: string): Promise<void> {
  return request<void>(`/api/transactions/${id}`, {
    method: "DELETE",
  });
}
