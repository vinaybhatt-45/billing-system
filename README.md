# Inventory & Billing System (POS) for Small Businesses

Full-stack web app to manage products, stock, sales, invoices, and basic reports.

## Tech stack

- **Backend**: Node.js + Express + SQLite (via `better-sqlite3`)
- **Frontend**: React + Vite + React Router

## Project structure

- `backend/` – REST API, SQLite database, and business logic
- `frontend/` – React single-page application (POS UI, inventory, invoices, reports)

## Getting started

> You need Node.js installed on your machine.

### 1. Backend

```bash
cd "Inventory & Billing System for Small Businesses/backend"
npm install
npm run dev
```

Backend runs at `http://localhost:4000`.

The first run automatically creates a SQLite database file at `backend/data/pos.db` with tables for products, customers, sales, and sale_items.

### 2. Frontend

Open a new terminal:

```bash
cd "Inventory & Billing System for Small Businesses/frontend"
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and proxies API calls to the backend (`/api/*` → `http://localhost:4000`).

## Main features

- **Inventory**
  - Add products with name, SKU, price, and stock quantity
  - View current stock levels
- **POS (Point of Sale)**
  - Click products to add them to a cart
  - Adjust quantities, see running total
  - Record payment and automatically compute change
  - Updates stock levels when a sale is recorded
- **Invoices**
  - List recent sales with line items (acts as basic invoices)
- **Reports**
  - Total sales amount
  - Total number of products
  - Low-stock products (stock ≤ 5)

## Notes

- This is a starter implementation focused on clarity and extensibility.
- You can extend it with authentication, user roles, PDF invoice export, tax rules, discounts, and more as needed.



