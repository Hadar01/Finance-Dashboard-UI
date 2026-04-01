import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { applyFilters, exportToCSV, exportToJSON, formatCurrency } from '../utils/helpers';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import EmptyState from '../components/EmptyState';
import {
  LuSearch,
  LuPlus,
  LuDownload,
  LuFileJson,
  LuX,
  LuFolders,
  LuRefreshCw,
} from 'react-icons/lu';

/* Category options for the filter dropdown */
const categoryOptions = Object.entries(CATEGORIES).map(([key, val]) => ({
  value: key,
  label: val.label,
}));

/* ── Grouping helpers ─────────────────────────────────── */
function groupTransactions(transactions, groupBy) {
  if (groupBy === 'none') return null;

  const groups = {};
  transactions.forEach((tx) => {
    let key;
    if (groupBy === 'month') {
      const d = new Date(tx.date + 'T00:00:00');
      key = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    } else if (groupBy === 'category') {
      key = CATEGORIES[tx.category]?.label || tx.category;
    }
    if (!groups[key]) groups[key] = { label: key, transactions: [], total: 0 };
    groups[key].transactions.push(tx);
    groups[key].total += tx.type === 'expense' ? -tx.amount : tx.amount;
  });

  return Object.values(groups);
}

export default function Transactions() {
  const { state, dispatch, actions } = useApp();
  const { transactions, filters, role, isModalOpen, editingTransaction, loading } = state;

  const filtered = applyFilters(transactions, filters);
  const groups = groupTransactions(filtered, filters.groupBy);

  const setFilter = (patch) => dispatch({ type: 'SET_FILTERS', payload: patch });

  const handleSort = (sortBy, sortOrder) => setFilter({ sortBy, sortOrder });

  const handleEdit = (tx) => dispatch({ type: 'OPEN_MODAL', payload: tx });

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      actions.removeTransaction(id);
    }
  };

  const handleSave = (tx, isEdit) => {
    if (isEdit) {
      actions.editTransaction(tx.id, tx);
    } else {
      actions.addTransaction(tx);
    }
  };

  const hasActiveFilters =
    filters.search || filters.category !== 'all' || filters.type !== 'all';

  return (
    <div className="page-transition" key="transactions">
      {/* Header */}
      <div className="section-header">
        <h2>Transactions</h2>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {loading && (
            <span className="loading-indicator">
              <LuRefreshCw className="spin" /> Syncing…
            </span>
          )}
          {role === 'admin' && (
            <button
              className="btn btn-primary"
              onClick={() => dispatch({ type: 'OPEN_MODAL' })}
              id="add-transaction-btn"
            >
              <LuPlus /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-box">
          <LuSearch />
          <input
            className="input-field"
            type="text"
            placeholder="Search transactions…"
            value={filters.search}
            onChange={(e) => setFilter({ search: e.target.value })}
            id="search-input"
          />
        </div>

        <select
          className="select-field filter-select"
          value={filters.category}
          onChange={(e) => setFilter({ category: e.target.value })}
          id="category-filter"
        >
          <option value="all">All Categories</option>
          {categoryOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          className="select-field filter-select"
          value={filters.type}
          onChange={(e) => setFilter({ type: e.target.value })}
          id="type-filter"
          style={{ minWidth: 130 }}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Group By */}
        <select
          className="select-field filter-select"
          value={filters.groupBy}
          onChange={(e) => setFilter({ groupBy: e.target.value })}
          id="group-filter"
          style={{ minWidth: 140 }}
        >
          <option value="none">No Grouping</option>
          <option value="month">Group by Month</option>
          <option value="category">Group by Category</option>
        </select>

        {hasActiveFilters && (
          <button
            className="btn btn-ghost"
            onClick={() => dispatch({ type: 'RESET_FILTERS' })}
            title="Clear filters"
          >
            <LuX /> Clear
          </button>
        )}

        <div className="filter-actions">
          <button
            className="btn btn-secondary"
            onClick={() => exportToCSV(filtered)}
            title="Export as CSV"
          >
            <LuDownload /> CSV
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => exportToJSON(filtered)}
            title="Export as JSON"
          >
            <LuFileJson /> JSON
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="results-count">
        Showing {filtered.length} of {transactions.length} transactions
        {filters.groupBy !== 'none' && groups && ` · ${groups.length} groups`}
      </div>

      {/* Table — Grouped or Flat */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No transactions found"
          message={
            hasActiveFilters
              ? 'Try adjusting your search or filters.'
              : 'Add your first transaction to get started.'
          }
        />
      ) : groups ? (
        /* ── Grouped view ──────────────────────────────── */
        <div className="grouped-transactions">
          {groups.map((group) => (
            <div key={group.label} className="tx-group animate-in">
              <div className="tx-group-header">
                <div className="tx-group-label">
                  <LuFolders />
                  {group.label}
                </div>
                <div className="tx-group-meta">
                  <span>{group.transactions.length} transactions</span>
                  <span className={`tx-group-total ${group.total >= 0 ? 'text-success' : 'text-danger'}`}>
                    Net: {group.total >= 0 ? '+' : ''}{formatCurrency(group.total)}
                  </span>
                </div>
              </div>
              <TransactionTable
                transactions={group.transactions}
                role={role}
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSort={handleSort}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      ) : (
        /* ── Flat view ─────────────────────────────────── */
        <TransactionTable
          transactions={filtered}
          role={role}
          sortBy={filters.sortBy}
          sortOrder={filters.sortOrder}
          onSort={handleSort}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => dispatch({ type: 'CLOSE_MODAL' })}
        editingTransaction={editingTransaction}
        onSave={handleSave}
      />
    </div>
  );
}
