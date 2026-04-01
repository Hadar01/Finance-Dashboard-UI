import { CATEGORIES } from '../data/mockData';

/* ── Currency ───────────────────────────────────────── */
export const formatCurrency = (amount, compact = false) => {
  if (compact && Math.abs(amount) >= 1000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/* ── Dates ──────────────────────────────────────────── */
export const formatDate = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatDateShort = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const getMonthKey = (dateStr) => dateStr.substring(0, 7);

/* ── Financial Summary ──────────────────────────────── */
export const getFinancialSummary = (transactions) => {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);
  return {
    income,
    expenses,
    balance: income - expenses,
    savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
  };
};

/* ── Monthly Aggregation (for charts) ───────────────── */
export const getMonthlyData = (transactions) => {
  const months = {};
  transactions.forEach((t) => {
    const key = getMonthKey(t.date);
    if (!months[key]) months[key] = { month: key, income: 0, expenses: 0 };
    if (t.type === 'income') months[key].income += t.amount;
    else months[key].expenses += t.amount;
  });

  let runningBalance = 0;
  return Object.values(months)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => {
      runningBalance += m.income - m.expenses;
      return {
        ...m,
        net: m.income - m.expenses,
        balance: runningBalance,
        label: new Date(m.month + '-01T00:00:00').toLocaleDateString('en-US', { month: 'short' }),
      };
    });
};

/* ── Category Breakdown (for pie chart) ─────────────── */
export const getCategoryBreakdown = (transactions) => {
  const cats = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      cats[t.category] = (cats[t.category] || 0) + t.amount;
    });

  const total = Object.values(cats).reduce((s, v) => s + v, 0);

  return Object.entries(cats)
    .map(([category, amount]) => ({
      category,
      name: CATEGORIES[category]?.label || category,
      amount,
      color: CATEGORIES[category]?.color || '#888',
      percentage: total > 0 ? +((amount / total) * 100).toFixed(1) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
};

/* ── Insights Generator ─────────────────────────────── */
export const getInsights = (transactions) => {
  const monthly = getMonthlyData(transactions);
  const categories = getCategoryBreakdown(transactions);
  const summary = getFinancialSummary(transactions);
  const insights = [];

  // 1 — Top spending category
  if (categories.length > 0) {
    insights.push({
      type: 'top-category',
      title: 'Highest Spending',
      description: `${categories[0].name} is your biggest expense at ${categories[0].percentage}% of total spending.`,
      category: categories[0].category,
      amount: categories[0].amount,
      percentage: categories[0].percentage,
    });
  }

  // 2 — Month-over-month trend
  if (monthly.length >= 2) {
    const curr = monthly[monthly.length - 1];
    const prev = monthly[monthly.length - 2];
    const pctChange = prev.expenses > 0
      ? (((curr.expenses - prev.expenses) / prev.expenses) * 100).toFixed(1)
      : 0;
    const direction = pctChange > 0 ? 'increased' : 'decreased';
    insights.push({
      type: 'monthly-trend',
      title: 'Spending Trend',
      description: `Spending ${direction} by ${Math.abs(pctChange)}% from ${prev.label} to ${curr.label}.`,
      change: +pctChange,
      currentMonth: curr.label,
      previousMonth: prev.label,
      currentAmount: curr.expenses,
      previousAmount: prev.expenses,
    });
  }

  // 3 — Savings rate
  insights.push({
    type: 'savings',
    title: 'Savings Rate',
    description:
      summary.savingsRate >= 20
        ? `Great! You're saving ${summary.savingsRate.toFixed(1)}% of your income.`
        : `You're saving ${summary.savingsRate.toFixed(1)}% — aim for at least 20%.`,
    rate: +summary.savingsRate.toFixed(1),
    amount: summary.balance,
  });

  // 4 — Average daily spending
  const expenseTx = transactions.filter((t) => t.type === 'expense');
  if (expenseTx.length > 0) {
    const dates = expenseTx.map((t) => new Date(t.date + 'T00:00:00').getTime());
    const days = Math.max(1, Math.ceil((Math.max(...dates) - Math.min(...dates)) / 86400000));
    insights.push({
      type: 'daily-avg',
      title: 'Daily Average',
      description: `You spend roughly ${formatCurrency(summary.expenses / days)} per day on average.`,
      amount: summary.expenses / days,
      days,
    });
  }

  // 5 — Biggest single expense
  if (expenseTx.length > 0) {
    const biggest = expenseTx.reduce((max, t) => (t.amount > max.amount ? t : max), expenseTx[0]);
    insights.push({
      type: 'biggest-expense',
      title: 'Largest Expense',
      description: `"${biggest.description}" on ${formatDate(biggest.date)} was your single biggest expense.`,
      amount: biggest.amount,
      transaction: biggest,
    });
  }

  return insights;
};

/* ── Filtering & Sorting ────────────────────────────── */
export const applyFilters = (transactions, filters) => {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        (CATEGORIES[t.category]?.label || '').toLowerCase().includes(q)
    );
  }

  if (filters.category !== 'all') {
    result = result.filter((t) => t.category === filters.category);
  }

  if (filters.type !== 'all') {
    result = result.filter((t) => t.type === filters.type);
  }

  const sortMul = filters.sortOrder === 'asc' ? 1 : -1;
  result.sort((a, b) => {
    switch (filters.sortBy) {
      case 'date':
        return sortMul * a.date.localeCompare(b.date);
      case 'amount':
        return sortMul * (a.amount - b.amount);
      case 'description':
        return sortMul * a.description.localeCompare(b.description);
      case 'category':
        return sortMul * a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });

  return result;
};

/* ── Export ──────────────────────────────────────────── */
export const exportToCSV = (transactions) => {
  const header = 'Date,Description,Amount,Type,Category';
  const rows = transactions.map(
    (t) =>
      `${t.date},"${t.description}",${t.amount.toFixed(2)},${t.type},${CATEGORIES[t.category]?.label || t.category}`
  );
  const csv = [header, ...rows].join('\n');
  downloadBlob(csv, 'text/csv', `transactions_${todayStamp()}.csv`);
};

export const exportToJSON = (transactions) => {
  const json = JSON.stringify(transactions, null, 2);
  downloadBlob(json, 'application/json', `transactions_${todayStamp()}.json`);
};

function downloadBlob(content, type, filename) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}

function todayStamp() {
  return new Date().toISOString().split('T')[0];
}

/* ── Misc ───────────────────────────────────────────── */
export const generateId = () => Date.now() + Math.floor(Math.random() * 1000);
