import { useApp } from '../context/AppContext';
import {
  getInsights,
  getMonthlyData,
  getCategoryBreakdown,
  formatCurrency,
} from '../utils/helpers';
import InsightCards from '../components/InsightCards';
import MonthlyComparison from '../components/MonthlyComparison';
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
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <p className="tooltip-label">{d.name}</p>
      <p className="tooltip-value">{formatCurrency(d.amount)} · {d.percentage}%</p>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { transactions } = state;

  const insights = getInsights(transactions);
  const monthlyData = getMonthlyData(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  return (
    <div className="page-transition" key="insights">
      <div className="section-header">
        <h2>Insights & Analytics</h2>
      </div>

      {/* Insight Cards */}
      <InsightCards insights={insights} />

      {/* Monthly Comparison */}
      <MonthlyComparison data={monthlyData} />

      {/* Category Spending Horizontal Bar */}
      <div className="chart-container animate-in stagger-3" style={{ marginTop: 20 }}>
        <h3>Spending by Category</h3>
        <ResponsiveContainer width="100%" height={Math.max(240, categoryData.length * 44)}>
          <BarChart
            layout="vertical"
            data={categoryData}
            margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
          >
            <CartesianGrid
              stroke={
                document.documentElement.getAttribute('data-theme') === 'light'
                  ? 'rgba(0,0,0,0.06)'
                  : 'rgba(255,255,255,0.04)'
              }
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
    </div>
  );
}
