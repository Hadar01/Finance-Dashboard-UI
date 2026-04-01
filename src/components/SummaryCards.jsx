import { LuWallet, LuTrendingUp, LuTrendingDown, LuPiggyBank } from 'react-icons/lu';
import { formatCurrency } from '../utils/helpers';

export default function SummaryCards({ summary }) {
  const cards = [
    {
      key: 'balance',
      label: 'Total Balance',
      value: formatCurrency(summary.balance),
      sub: 'Net across all transactions',
      icon: LuWallet,
      variant: 'balance',
    },
    {
      key: 'income',
      label: 'Total Income',
      value: formatCurrency(summary.income),
      sub: `${summary.incomeCount || ''} deposits`.trim(),
      icon: LuTrendingUp,
      variant: 'income',
    },
    {
      key: 'expenses',
      label: 'Total Expenses',
      value: formatCurrency(summary.expenses),
      sub: `${summary.expenseCount || ''} transactions`.trim(),
      icon: LuTrendingDown,
      variant: 'expenses',
    },
    {
      key: 'savings',
      label: 'Savings Rate',
      value: `${summary.savingsRate.toFixed(1)}%`,
      sub: summary.savingsRate >= 20 ? 'Healthy savings' : 'Below 20% target',
      icon: LuPiggyBank,
      variant: 'savings',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={c.key}
            className={`summary-card summary-card--${c.variant} animate-in stagger-${i + 1}`}
          >
            <div className="summary-icon">
              <Icon />
            </div>
            <div className="summary-label">{c.label}</div>
            <div className="summary-value">{c.value}</div>
            <div className="summary-sub">{c.sub}</div>
          </div>
        );
      })}
    </div>
  );
}
