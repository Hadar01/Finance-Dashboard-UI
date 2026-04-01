import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import {
  fetchTransactions as apiFetch,
  createTransaction as apiCreate,
  updateTransaction as apiUpdate,
  deleteTransaction as apiDelete,
} from '../services/api';

/* ── Storage keys ───────────────────────────────────── */
const KEYS = {
  THEME: 'noir_finance_theme',
  ROLE: 'noir_finance_role',
};

/* ── Initial state ──────────────────────────────────── */
const defaults = {
  transactions: [],
  loading: false,
  error: null,
  role: 'admin',          // 'viewer' | 'admin'
  theme: 'dark',          // 'dark'  | 'light'
  currentPage: 'dashboard',
  filters: {
    search: '',
    category: 'all',
    type: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
    groupBy: 'none',      // 'none' | 'month' | 'category'
  },
  editingTransaction: null,
  isModalOpen: false,
  sidebarOpen: false,
};

/* ── Reducer ────────────────────────────────────────── */
function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null };

    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload };

    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload, loading: false };

    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
        isModalOpen: false,
        editingTransaction: null,
        loading: false,
      };

    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
        isModalOpen: false,
        editingTransaction: null,
        loading: false,
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
        loading: false,
      };

    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'SET_THEME':
      return { ...state, theme: action.payload };

    case 'SET_PAGE':
      return { ...state, currentPage: action.payload, sidebarOpen: false };

    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'RESET_FILTERS':
      return { ...state, filters: defaults.filters };

    case 'OPEN_MODAL':
      return { ...state, isModalOpen: true, editingTransaction: action.payload || null };

    case 'CLOSE_MODAL':
      return { ...state, isModalOpen: false, editingTransaction: null };

    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };

    case 'CLOSE_SIDEBAR':
      return { ...state, sidebarOpen: false };

    default:
      return state;
  }
}

/* ── Context ────────────────────────────────────────── */
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, defaults, (init) => {
    const savedTheme = localStorage.getItem(KEYS.THEME);
    const savedRole = localStorage.getItem(KEYS.ROLE);
    return {
      ...init,
      theme: savedTheme || 'dark',
      role: savedRole || 'admin',
    };
  });

  /* ── Mock API actions ─────────────────────────────── */
  const loadTransactions = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await apiFetch();
      if (res.ok) dispatch({ type: 'SET_TRANSACTIONS', payload: res.data });
      else dispatch({ type: 'SET_ERROR', payload: res.error });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const addTransaction = useCallback(async (tx) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await apiCreate(tx);
      if (res.ok) dispatch({ type: 'ADD_TRANSACTION', payload: res.data });
      else dispatch({ type: 'SET_ERROR', payload: res.error });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const editTransaction = useCallback(async (id, updates) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await apiUpdate(id, updates);
      if (res.ok) dispatch({ type: 'UPDATE_TRANSACTION', payload: res.data });
      else dispatch({ type: 'SET_ERROR', payload: res.error });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  const removeTransaction = useCallback(async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await apiDelete(id);
      if (res.ok) dispatch({ type: 'DELETE_TRANSACTION', payload: id });
      else dispatch({ type: 'SET_ERROR', payload: res.error });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: e.message });
    }
  }, []);

  /* ── Load data on mount via mock API ──────────────── */
  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  /* sync theme to <html> and localStorage */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(KEYS.THEME, state.theme);
  }, [state.theme]);

  /* sync role */
  useEffect(() => {
    localStorage.setItem(KEYS.ROLE, state.role);
  }, [state.role]);

  /* hash routing */
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace('#/', '') || 'dashboard';
      if (['dashboard', 'transactions', 'insights'].includes(hash)) {
        dispatch({ type: 'SET_PAGE', payload: hash });
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const actions = { loadTransactions, addTransaction, editTransaction, removeTransaction };

  return (
    <AppContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
