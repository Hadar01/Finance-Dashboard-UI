import { useState, useEffect, useCallback } from 'react';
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
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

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
    setErrors({});
    setSubmitting(false);
  }, [editingTransaction, isOpen]);

  /* ── Close on Escape key ──────────────────────────── */
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const categories = form.type === 'income' ? incomeCategories : expenseCategories;

  /* ── Validation ───────────────────────────────────── */
  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || parseFloat(form.amount) <= 0) e.amount = 'Amount must be greater than 0';
    if (isNaN(parseFloat(form.amount))) e.amount = 'Enter a valid number';
    if (!form.category) e.category = 'Select a category';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    const transaction = {
      id: editingTransaction ? editingTransaction.id : generateId(),
      description: form.description.trim(),
      amount: parseFloat(parseFloat(form.amount).toFixed(2)),
      category: form.category,
      type: form.type,
      date: form.date,
    };

    await onSave(transaction, !!editingTransaction);
    setSubmitting(false);
  };

  const update = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'type') next.category = '';
      return next;
    });
    /* Clear field error on edit */
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={editingTransaction ? 'Edit Transaction' : 'Add Transaction'}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>

        <form onSubmit={handleSubmit} noValidate>
          {/* Description */}
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label htmlFor="tx-desc">Description</label>
            <input
              id="tx-desc"
              className={`input-field ${errors.description ? 'input-error' : ''}`}
              type="text"
              placeholder="e.g. Grocery Store"
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              maxLength={100}
              autoFocus
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          {/* Amount + Date */}
          <div className="form-row" style={{ marginBottom: 16 }}>
            <div className="form-group">
              <label htmlFor="tx-amount">Amount ($)</label>
              <input
                id="tx-amount"
                className={`input-field ${errors.amount ? 'input-error' : ''}`}
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => update('amount', e.target.value)}
              />
              {errors.amount && <span className="field-error">{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="tx-date">Date</label>
              <input
                id="tx-date"
                className={`input-field ${errors.date ? 'input-error' : ''}`}
                type="date"
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>
          </div>

          {/* Type */}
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

          {/* Category */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              className={`select-field ${errors.category ? 'input-error' : ''}`}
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
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving…' : editingTransaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
