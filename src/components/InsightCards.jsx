import { CATEGORIES } from '../data/mockData';
import { formatCurrency } from '../utils/helpers';
import {
  LuTrendingUp,
  LuTrendingDown,
  LuPiggyBank,
  LuCalendar,
  LuReceipt,
} from 'react-icons/lu';

const ICONS = {
  'top-category':    LuReceipt,
  'monthly-trend':   LuCalendar,
  'savings':         LuPiggyBank,
  'daily-avg':       LuCalendar,
  'biggest-expense': LuReceipt,
};

const COLORS = {
  'top-category':    'gold',
  'monthly-trend':   'blue',
  'savings':         'green',
  'daily-avg':       'rose',
  'biggest-expense': 'gold',
};

export default function InsightCards({ insights }) {
  if (!insights?.length) return null;

  return (
    <div className="insights-grid">
      {insights.map((insight, idx) => {
        const Icon = ICONS[insight.type] || LuTrendingUp;
        const color = COLORS[insight.type] || 'gold';

        let displayValue = '';
        switch (insight.type) {
          case 'top-category':
            displayValue = CATEGORIES[insight.category]?.label || insight.category;
            break;
          case 'monthly-trend':
            displayValue = `${insight.change > 0 ? '+' : ''}${insight.change}%`;
            break;
          case 'savings':
            displayValue = `${insight.rate}%`;
            break;
          case 'daily-avg':
            displayValue = formatCurrency(insight.amount);
            break;
          case 'biggest-expense':
            displayValue = formatCurrency(insight.amount);
            break;
          default:
            displayValue = '—';
        }

        return (
          <div key={idx} className={`insight-card animate-in stagger-${(idx % 4) + 1}`}>
            <div className={`insight-icon insight-icon--${color}`}>
              <Icon />
            </div>
            <div className="insight-title">{insight.title}</div>
            <div className="insight-value">{displayValue}</div>
            <div className="insight-description">{insight.description}</div>
          </div>
        );
      })}
    </div>
  );
}
