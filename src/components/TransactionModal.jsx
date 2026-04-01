import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/mockData';
import { generateId } from '../utils/helpers';

const expenseCategories = Object.entries(CATEGORIES).filter(
  ([, v]) => !['Salary', 'Freelance'].includes(v.label)
);
const incomeCategories = Object.entries(CATEGORIES).filter(([, v]) =>
  ['Salary', 'Freelance'].includes(v.label)
);

const emptyForm = {
  description: '',
  amount: '',
  category: '',
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
};

export default function TransactionModal({ isOpen, onClose, editingTransaction, onSave }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        type: editingTransaction.type,
        date: editingTransaction.date,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingTransaction, isOpen]);

  if (!isOpen) return null;

  const categories = form.type === 'income' ? incomeCategories : expenseCategories;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount || !form.category || !form.date) return;

    const transaction = {
      id: editingTransaction ? editingTransaction.id : generateId(),
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
    };

    onSave(transaction, !!editingTransaction);
  };

  const update = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      /* Reset category when switching types */
      if (field === 'type') {
        next.category = '';
      }
      return next;
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label htmlFor="tx-desc">Description</label>
            <input
              id="tx-desc"
              className="input-field"
              type="text"
              placeholder="e.g. Grocery Store"
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-row" style={{ marginBottom: 16 }}>
            <div className="form-group">
              <label htmlFor="tx-amount">Amount ($)</label>
              <input
                id="tx-amount"
                className="input-field"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => update('amount', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="tx-date">Date</label>
              <input
                id="tx-date"
                className="input-field"
                type="date"
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 16 }}>
            <label>Type</label>
            <div className="radio-group">
              <div className="radio-option">
                <input
                  type="radio"
                  id="type-expense"
                  name="type"
                  value="expense"
                  checked={form.type === 'expense'}
                  onChange={() => update('type', 'expense')}
                />
                <label htmlFor="type-expense" className="radio-label">
                  Expense
                </label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="type-income"
                  name="type"
                  value="income"
                  checked={form.type === 'income'}
                  onChange={() => update('type', 'income')}
                />
                <label htmlFor="type-income" className="radio-label">
                  Income
                </label>
              </div>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              className="select-field"
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
            >
              <option value="">Select category…</option>
              {categories.map(([key, cat]) => (
                <option key={key} value={key}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!form.description || !form.amount || !form.category}
            >
              {editingTransaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
