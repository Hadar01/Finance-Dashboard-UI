import { useApp } from '../context/AppContext';
import {
  getInsights,
  getMonthlyData,
  getCategoryBreakdown,
  formatCurrency,
} from '../utils/helpers';
import InsightCards from '../components/InsightCards';
import MonthlyComparison from '../components/MonthlyComparison';
import EmptyState from '../components/EmptyState';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;
  return (
    <div className="custom-tooltip">
      <p className="tooltip-label">{d.name || '—'}</p>
      <p className="tooltip-value">{formatCurrency(d.amount || 0)} · {d.percentage ?? 0}%</p>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { transactions } = state;

  /* ── Edge case: no transactions ───────────────────── */
  if (transactions.length === 0) {
    return (
      <div className="page-transition" key="insights">
        <div className="section-header"><h2>Insights & Analytics</h2></div>
        <EmptyState
          title="No data to analyze"
          message="Add some transactions to see insights and analytics here."
        />
      </div>
    );
  }

  const insights = getInsights(transactions);
  const monthlyData = getMonthlyData(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  const theme = document.documentElement.getAttribute('data-theme');
  const gridColor = theme === 'light' ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)';

  return (
    <div className="page-transition" key="insights">
      <div className="section-header">
        <h2>Insights & Analytics</h2>
      </div>

      {/* Insight Cards */}
      {insights.length > 0 ? (
        <InsightCards insights={insights} />
      ) : (
        <div className="card" style={{ marginBottom: 28 }}>
          <EmptyState title="No insights available" message="Need more transaction data." />
        </div>
      )}

      {/* Monthly Comparison */}
      {monthlyData.length > 0 ? (
        <MonthlyComparison data={monthlyData} />
      ) : (
        <div className="chart-container" style={{ marginBottom: 20 }}>
          <h3>Monthly Income vs Expenses</h3>
          <EmptyState title="Not enough data" message="Need at least 1 month of transactions." />
        </div>
      )}

      {/* Category Spending Horizontal Bar */}
      {categoryData.length > 0 ? (
        <div className="chart-container animate-in stagger-3" style={{ marginTop: 20 }}>
          <h3>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={Math.max(240, categoryData.length * 44)}>
            <BarChart
              layout="vertical"
              data={categoryData}
              margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
            >
              <CartesianGrid
                stroke={gridColor}
                strokeDasharray="3 3"
                horizontal={false}
              />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatCurrency(v, true)}
              />
              <YAxis
                type="category"
                dataKey="name"
                axisLine={false}
                tickLine={false}
                width={90}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" radius={[0, 4, 4, 0]} maxBarSize={28}>
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="chart-container" style={{ marginTop: 20 }}>
          <h3>Spending by Category</h3>
          <EmptyState title="No expenses" message="Add expense transactions to see category spending." />
        </div>
      )}
    </div>
  );
}
