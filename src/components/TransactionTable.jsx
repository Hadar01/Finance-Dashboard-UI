import { CATEGORIES } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/helpers';
import { LuPencil, LuTrash2, LuArrowUp, LuArrowDown } from 'react-icons/lu';

const SORT_FIELDS = [
  { key: 'date', label: 'Date' },
  { key: 'description', label: 'Description' },
  { key: 'amount', label: 'Amount' },
  { key: 'category', label: 'Category' },
];

export default function TransactionTable({
  transactions,
  role,
  sortBy,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
}) {
  const handleSort = (field) => {
    if (sortBy === field) {
      onSort(field, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      onSort(field, 'desc');
    }
  };

  if (transactions.length === 0) {
    return null; /* parent renders EmptyState */
  }

  return (
    <div className="table-wrapper">
      <table className="data-table" id="transactions-table">
        <thead>
          <tr>
            {SORT_FIELDS.map((f) => (
              <th
                key={f.key}
                className={sortBy === f.key ? 'sorted' : ''}
                onClick={() => handleSort(f.key)}
              >
                {f.label}
                <span className="sort-icon">
                  {sortBy === f.key
                    ? sortOrder === 'asc'
                      ? '▲'
                      : '▼'
                    : '⇅'}
                </span>
              </th>
            ))}
            <th>Type</th>
            {role === 'admin' && <th style={{ width: 90 }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => {
            const cat = CATEGORIES[tx.category];
            return (
              <tr key={tx.id}>
                <td className="tx-date">{formatDate(tx.date)}</td>
                <td className="tx-description">{tx.description}</td>
                <td>
                  <span className={`tx-amount tx-amount--${tx.type}`}>
                    {tx.type === 'income' ? '+' : '−'}
                    {formatCurrency(tx.amount)}
                  </span>
                </td>
                <td>
                  <span className="category-badge">
                    <span
                      className="category-dot"
                      style={{ background: cat?.color || '#888' }}
                    />
                    {cat?.label || tx.category}
                  </span>
                </td>
                <td>
                  <span className={`tx-type-badge tx-type-badge--${tx.type}`}>
                    {tx.type === 'income' ? <LuArrowUp /> : <LuArrowDown />}
                    {tx.type}
                  </span>
                </td>
                {role === 'admin' && (
                  <td>
                    <div className="tx-actions">
                      <button
                        className="tx-action-btn"
                        onClick={() => onEdit(tx)}
                        title="Edit transaction"
                      >
                        <LuPencil />
                      </button>
                      <button
                        className="tx-action-btn tx-action-btn--delete"
                        onClick={() => onDelete(tx.id)}
                        title="Delete transaction"
                      >
                        <LuTrash2 />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
