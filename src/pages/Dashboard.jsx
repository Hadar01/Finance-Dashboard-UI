import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import {
  getFinancialSummary,
  getMonthlyData,
  getCategoryBreakdown,
  formatCurrency,
  formatDateShort,
} from '../utils/helpers';
import SummaryCards from '../components/SummaryCards';
import BalanceTrend from '../components/BalanceTrend';
import SpendingBreakdown from '../components/SpendingBreakdown';
import EmptyState from '../components/EmptyState';
import { LuArrowRight } from 'react-icons/lu';

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const { transactions } = state;

  /* ── Edge case: no transactions ───────────────────── */
  if (transactions.length === 0) {
    return (
      <div className="page-transition" key="dashboard">
        <EmptyState
          title="No transactions yet"
          message="Add your first transaction to see your financial overview here."
        />
      </div>
    );
  }

  const summary = getFinancialSummary(transactions);
  summary.incomeCount = transactions.filter((t) => t.type === 'income').length;
  summary.expenseCount = transactions.filter((t) => t.type === 'expense').length;

  const monthlyData = getMonthlyData(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  const recentTx = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="page-transition" key="dashboard">
      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Charts Row */}
      <div className="charts-grid">
        {monthlyData.length > 0 ? (
          <BalanceTrend data={monthlyData} />
        ) : (
          <div className="chart-container">
            <h3>Balance Trend</h3>
            <EmptyState title="Not enough data" message="Need at least 1 month of transactions." />
          </div>
        )}

        {categoryData.length > 0 ? (
          <SpendingBreakdown data={categoryData} />
        ) : (
          <div className="chart-container">
            <h3>Spending Breakdown</h3>
            <EmptyState title="No expenses" message="Add expense transactions to see the breakdown." />
          </div>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="card animate-in stagger-4">
        <div className="card-header">
          <h3>Recent Transactions</h3>
          <a
            href="#/transactions"
            className="view-all-link"
            onClick={() => dispatch({ type: 'SET_PAGE', payload: 'transactions' })}
          >
            View all <LuArrowRight />
          </a>
        </div>
        <div className="recent-tx">
          {recentTx.length === 0 ? (
            <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No recent transactions.
            </div>
          ) : (
            recentTx.map((tx) => {
              const cat = CATEGORIES[tx.category];
              return (
                <div key={tx.id} className="recent-tx-item">
                  <div
                    className="recent-tx-icon"
                    style={{
                      background: cat?.color ? `${cat.color}18` : 'var(--bg-secondary)',
                      color: cat?.color || 'var(--text-muted)',
                    }}
                  >
                    {tx.type === 'income' ? '↑' : '↓'}
                  </div>
                  <div className="recent-tx-info">
                    <div className="recent-tx-desc">{tx.description}</div>
                    <div className="recent-tx-cat">
                      {cat?.label || tx.category} · {formatDateShort(tx.date)}
                    </div>
                  </div>
                  <div className={`recent-tx-amount recent-tx-amount--${tx.type}`}>
                    {tx.type === 'income' ? '+' : '−'}
                    {formatCurrency(tx.amount)}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
