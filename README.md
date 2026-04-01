# Noir Finance — Dashboard

A visually polished, interactive finance dashboard built with **React 18 + Vite**. Designed with a "Noir Deco" aesthetic — dark luxury fintech meets Art Deco geometry — featuring gold accents, elegant serif typography, and smooth micro-animations.

![React](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

### Core
| Feature | Description |
|---|---|
| **Dashboard Overview** | Summary cards (Balance, Income, Expenses, Savings Rate), balance trend area chart, spending breakdown donut chart, recent transactions list |
| **Transactions** | Full table with search, category/type filters, column sorting, add/edit/delete (admin), CSV & JSON export |
| **Insights** | Auto-generated insight cards, monthly income vs expenses comparison chart, category spending horizontal bar chart |
| **Role-Based UI** | Toggle between Viewer (read-only) and Admin (full CRUD) — no backend needed |
| **State Management** | React Context + `useReducer` for transactions, filters, role, theme, and modal state |

### Extras
- 🌗 **Dark / Light theme** with localStorage persistence
- 💾 **Data persistence** — transactions saved to localStorage
- 🎬 **Staggered animations** — fade-up reveals on page load
- 📱 **Fully responsive** — mobile sidebar overlay, adaptive grids
- 📤 **Export** — download filtered transactions as CSV or JSON
- 🚫 **Empty states** — graceful handling when filters match nothing
- 🔍 **Real-time search** — instant filtering as you type

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
#    → http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 🏗 Project Structure

```
src/
├── main.jsx                 # Entry point — renders App in AppProvider
├── App.jsx                  # Root component — hash-based page routing
├── index.css                # Design system — tokens, components, responsive
│
├── context/
│   └── AppContext.jsx        # Global state — useReducer + localStorage
│
├── data/
│   └── mockData.js           # 62 realistic transactions, 10 categories
│
├── pages/
│   ├── Dashboard.jsx         # Overview: cards + charts + recent list
│   ├── Transactions.jsx      # Table with search, filter, sort, CRUD
│   └── Insights.jsx          # Analytics: insights + comparison charts
│
├── components/
│   ├── Layout.jsx            # Shell: sidebar + header + content
│   ├── Sidebar.jsx           # Navigation with active indicators
│   ├── Header.jsx            # Title, role toggle, theme toggle
│   ├── SummaryCards.jsx      # 4 metric cards with icons
│   ├── BalanceTrend.jsx      # Area chart (time-based)
│   ├── SpendingBreakdown.jsx # Donut chart (categorical)
│   ├── TransactionTable.jsx  # Sortable data table
│   ├── TransactionModal.jsx  # Add/edit form modal
│   ├── MonthlyComparison.jsx # Grouped bar chart
│   ├── InsightCards.jsx      # Auto-generated insight cards
│   └── EmptyState.jsx        # Empty/no-data fallback
│
└── utils/
    └── helpers.js            # Formatters, aggregations, export, filters
```

---

## 🎨 Design Decisions

### Aesthetic: "Noir Deco"
- **Typography**: *Fraunces* variable serif for display headings, *Sora* geometric sans for body text — both loaded from Google Fonts
- **Color palette**: Rich black `#060608` base, warm gold `#d4a853` accent, sage green for income, dusty rose for expenses
- **Light mode**: Warm cream `#faf7f2` with the same gold accent system
- **Effects**: Subtle film-grain overlay, glassmorphism cards, staggered fade-up animations, geometric gold accent lines

### Architecture
- **No routing library** — simple hash-based routing (`#/dashboard`, `#/transactions`, `#/insights`) with `hashchange` listener, zero extra dependencies
- **Context + useReducer** — centralized state management without Redux overhead. All state changes are dispatched as actions
- **localStorage sync** — theme, role, and transaction data persist across sessions
- **Component modularity** — each component has a single responsibility and receives data via props; pages compose components and connect to context

### Role-Based UI
Roles are simulated client-side. Switching between **Viewer** and **Admin** via the header toggle:
- **Viewer**: All edit/add/delete controls are hidden. Data is read-only.
- **Admin**: "Add Transaction" button visible, inline edit and delete actions on each row, modal form for creating/editing.

### Trade-offs
- **No backend** — all data is static/localStorage. In production, this would connect to an API.
- **Hash routing** — chosen over `react-router` to keep dependencies minimal. Works well for a 3-page SPA.
- **Single CSS file** — design tokens + component styles in one file for simplicity. In a larger app, CSS modules or styled-components would be preferable.

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Build Tool | Vite 5 |
| Charts | Recharts |
| Icons | react-icons (Lucide) |
| State | Context API + useReducer |
| Styling | Vanilla CSS + Custom Properties |
| Persistence | localStorage |
| Routing | Hash-based (no library) |

---

## 📋 Assumptions

1. All financial amounts are in USD
2. Mock data spans October 2025 — March 2026 (6 months)
3. Role switching is for UI demonstration only — no authentication
4. Transactions are stored locally and reset by clearing localStorage

---

*Built for evaluation purposes. Designed to demonstrate frontend architecture, UI/UX thinking, and attention to detail.*
