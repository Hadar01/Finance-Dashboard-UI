import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../utils/helpers';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <p className="tooltip-label">{d.name}</p>
      <p className="tooltip-value">
        {formatCurrency(d.amount)} · {d.percentage}%
      </p>
    </div>
  );
}

export default function SpendingBreakdown({ data }) {
  const top = data.slice(0, 6);

  return (
    <div className="chart-container animate-in stagger-3">
      <h3>Spending Breakdown</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={top}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="amount"
            stroke="none"
          >
            {top.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="pie-legend">
        {top.map((entry) => (
          <div key={entry.category} className="pie-legend-item">
            <span className="pie-legend-dot" style={{ background: entry.color }} />
            <span className="pie-legend-label">{entry.name}</span>
            <span className="pie-legend-value">{formatCurrency(entry.amount)}</span>
            <span className="pie-legend-pct">{entry.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
