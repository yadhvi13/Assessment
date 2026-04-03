import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function TransactionModal({ isOpen, onClose, transactionToEdit = null }) {
  const { addTransaction, updateTransaction } = useApp();
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  });

  useEffect(() => {
    if (transactionToEdit) {
      setFormData({
        ...transactionToEdit,
        amount: String(transactionToEdit.amount)
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense'
      });
    }
  }, [transactionToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.category || !formData.date) return;

    const payload = {
      ...formData,
      amount: Number(formData.amount)
    };

    if (transactionToEdit) {
      updateTransaction(transactionToEdit.id, payload);
    } else {
      addTransaction(payload);
    }
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="text-xl font-bold">{transactionToEdit ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="modal-body flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label className="label">Type</label>
                <select name="type" value={formData.type} onChange={handleChange} className="select" required>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              
              <div className="input-group">
                <label className="label">Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} className="input" required />
              </div>
            </div>
            
            <div className="input-group">
              <label className="label">Amount</label>
              <input type="number" step="0.01" min="0" name="amount" value={formData.amount} onChange={handleChange} placeholder="0.00" className="input" required />
            </div>
            
            <div className="input-group">
              <label className="label">Description</label>
              <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="What was this for?" className="input" required />
            </div>
            
            <div className="input-group">
              <label className="label">Category</label>
              <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g. Groceries, Salary, Rent" className="input" required />
            </div>
          </div>
          
          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary">
              {transactionToEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
