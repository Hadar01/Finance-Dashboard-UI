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
import { LuArrowRight } from 'react-icons/lu';

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const { transactions } = state;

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
        <BalanceTrend data={monthlyData} />
        <SpendingBreakdown data={categoryData} />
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
          {recentTx.map((tx) => {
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
          })}
        </div>
      </div>
    </div>
  );
}
