/**
 * Mock API Service
 * Simulates async REST API calls with realistic network delays.
 * All operations work against localStorage for persistence.
 */

import { initialTransactions } from '../data/mockData';

const STORAGE_KEY = 'noir_finance_transactions';
const DELAY = { min: 300, max: 800 };

/* ── Helpers ────────────────────────────────────────── */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const randomDelay = () =>
  sleep(DELAY.min + Math.random() * (DELAY.max - DELAY.min));

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [...initialTransactions];
  } catch {
    return [...initialTransactions];
  }
}

function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* ── Mock API Endpoints ─────────────────────────────── */

/**
 * GET /api/transactions
 * Fetch all transactions.
 */
export async function fetchTransactions() {
  await randomDelay();
  const data = readStore();
  return { ok: true, data, total: data.length };
}

/**
 * POST /api/transactions
 * Create a new transaction.
 */
export async function createTransaction(transaction) {
  await randomDelay();

  if (!transaction.description || !transaction.amount || !transaction.category) {
    return { ok: false, error: 'Missing required fields' };
  }

  const data = readStore();
  const newTx = {
    ...transaction,
    id: Date.now() + Math.floor(Math.random() * 1000),
  };
  data.unshift(newTx);
  writeStore(data);

  return { ok: true, data: newTx };
}

/**
 * PUT /api/transactions/:id
 * Update an existing transaction.
 */
export async function updateTransaction(id, updates) {
  await randomDelay();

  const data = readStore();
  const index = data.findIndex((t) => t.id === id);

  if (index === -1) {
    return { ok: false, error: `Transaction ${id} not found` };
  }

  data[index] = { ...data[index], ...updates, id };
  writeStore(data);

  return { ok: true, data: data[index] };
}

/**
 * DELETE /api/transactions/:id
 * Delete a transaction.
 */
export async function deleteTransaction(id) {
  await randomDelay();

  const data = readStore();
  const filtered = data.filter((t) => t.id !== id);

  if (filtered.length === data.length) {
    return { ok: false, error: `Transaction ${id} not found` };
  }

  writeStore(filtered);
  return { ok: true };
}

/**
 * GET /api/transactions/summary
 * Get aggregated financial summary.
 */
export async function fetchSummary() {
  await randomDelay();

  const data = readStore();
  const income = data.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = data.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return {
    ok: true,
    data: {
      income,
      expenses,
      balance: income - expenses,
      savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
      totalTransactions: data.length,
    },
  };
}
