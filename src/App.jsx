import { useApp } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import { LuRefreshCw, LuX, LuTriangleAlert } from 'react-icons/lu';

const pages = {
  dashboard: Dashboard,
  transactions: Transactions,
  insights: Insights,
};

export default function App() {
  const { state, dispatch, actions } = useApp();
  const Page = pages[state.currentPage] || Dashboard;

  return (
    <Layout>
      {/* ── Global Error Toast ──────────────────────── */}
      {state.error && (
        <div className="toast toast--error" role="alert">
          <LuTriangleAlert />
          <span>{state.error}</span>
          <button
            className="toast-close"
            onClick={() => dispatch({ type: 'SET_ERROR', payload: null })}
            aria-label="Dismiss"
          >
            <LuX />
          </button>
        </div>
      )}

      {/* ── Full-page loading on initial fetch ──────── */}
      {state.loading && state.transactions.length === 0 ? (
        <div className="loading-overlay" role="status" aria-label="Loading data">
          <LuRefreshCw className="spin" />
          <p>Loading your financial data…</p>
        </div>
      ) : (
        <Page />
      )}
    </Layout>
  );
}
