# Spendly Frontend

Personal expense tracker dashboard built with **Next.js 16 + TypeScript + Tailwind CSS**.

This is the frontend for the Spendly one-day project. It currently uses **mock data** so you can run and test the full UI without the backend. Later it will connect to a FastAPI + PostgreSQL backend.

## Features

- Dashboard summary cards (Total Income, Total Expenses, Current Balance)
- Transaction list with date, title, category, type, amount
- Create / Edit transaction modal with validation
- Delete with confirmation dialog
- Filter by type (Income / Expense) and category
- Empty states and responsive layout
- Clean light SaaS-style UI

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- pnpm

## Getting started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Dashboard.tsx     # Main client component (state + orchestration)
│   ├── SummaryCards.tsx
│   ├── TransactionFilters.tsx
│   ├── TransactionTable.tsx
│   ├── TransactionForm.tsx
│   ├── EmptyState.tsx
│   └── ConfirmDialog.tsx
├── lib/
│   ├── mock-data.ts
│   └── utils.ts
└── types/
    └── transaction.ts
```

## Next steps (backend integration)

1. Replace mock data in `Dashboard.tsx` with API calls to your FastAPI endpoints.
2. Add `NEXT_PUBLIC_API_BASE_URL` in `.env.local`.
3. Create a small API client in `src/lib/api.ts`.

Suggested endpoints (matching the product brief):

- `GET  /api/transactions`
- `GET  /api/transactions/summary`
- `POST /api/transactions`
- `PUT  /api/transactions/:id`
- `DELETE /api/transactions/:id`

## Scripts

| Command       | Description              |
|---------------|--------------------------|
| `pnpm dev`    | Start development server |
| `pnpm build`  | Production build         |
| `pnpm start`  | Run production build     |
| `pnpm lint`   | Run ESLint               |
