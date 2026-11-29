import { Transaction } from "@/types/transaction";

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    title: "Monthly salary",
    amount: 4500,
    type: "INCOME",
    category: "Salary",
    date: "2026-11-25",
  },
  {
    id: "2",
    title: "Groceries",
    amount: 120.5,
    type: "EXPENSE",
    category: "Food",
    date: "2026-11-24",
  },
  {
    id: "3",
    title: "Train pass",
    amount: 80,
    type: "EXPENSE",
    category: "Transport",
    date: "2026-11-22",
  },
  {
    id: "4",
    title: "Freelance project",
    amount: 850,
    type: "INCOME",
    category: "Freelance",
    date: "2026-11-20",
  },
  {
    id: "5",
    title: "Netflix subscription",
    amount: 15.99,
    type: "EXPENSE",
    category: "Entertainment",
    date: "2026-11-18",
  },
  {
    id: "6",
    title: "Electricity bill",
    amount: 95.4,
    type: "EXPENSE",
    category: "Bills",
    date: "2026-11-15",
  },
];
