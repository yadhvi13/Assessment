import { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TransactionModal from './TransactionModal';
import { format } from 'date-fns';

export default function TransactionsView() {
  const { transactions, role, deleteTransaction } = useApp();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions];
    
    // Filter
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }
    
    // Search
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.description.toLowerCase().includes(lower) || 
        t.category.toLowerCase().includes(lower)
      );
    }
    
    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      if (sortOrder === 'newest') return dateB - dateA;
      if (sortOrder === 'oldest') return dateA - dateB;
      if (sortOrder === 'highest') return b.amount - a.amount;
      if (sortOrder === 'lowest') return a.amount - b.amount;
      return 0;
    });
    
    return result;
  }, [transactions, searchTerm, filterType, sortOrder]);

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  return (
    <div className="animate-slide-up delay-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-3xl font-bold">Recent Transactions</h2>
        {role === 'admin' && (
          <button onClick={handleAdd} className="btn btn-primary animate-scale-in delay-400">
            <Plus size={18} />
            <span>Add Transaction</span>
          </button>
        )}
      </div>

      <div className="card mb-6 p-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-1/3">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-muted" />
            </div>
            <input
              type="text"
              placeholder="Search description or category..."
              className="input pl-10"
              style={{ paddingLeft: '2.5rem' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none flex items-center gap-2">
              <Filter size={18} className="text-muted" />
              <select className="select py-2" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="all">All Types</option>
                <option value="income">Income Only</option>
                <option value="expense">Expense Only</option>
              </select>
            </div>
            
            <select className="select py-2 flex-1 md:flex-none" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
               <option value="newest">Newest First</option>
               <option value="oldest">Oldest First</option>
               <option value="highest">Highest Amount</option>
               <option value="lowest">Lowest Amount</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filteredAndSorted.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  {role === 'admin' && <th className="text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredAndSorted.map(transaction => (
                  <tr key={transaction.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${transaction.type === 'income' ? 'badge-success' : 'badge-danger'}`} style={{background: transaction.type === 'income' ? 'var(--success-bg)' : 'var(--danger-bg)'}}>
                          {transaction.type === 'income' ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                        </div>
                        <span className="font-medium">{transaction.description}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ background: 'var(--bg-alt)', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                        {transaction.category}
                      </span>
                    </td>
                    <td className="text-muted text-sm">
                      {format(new Date(transaction.date), 'MMM dd, yyyy')}
                    </td>
                    <td className={`font-semibold ${transaction.type === 'income' ? 'success-text' : ''}`}>
                       {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    {role === 'admin' && (
                      <td className="text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(transaction)} className="p-1.5 rounded bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors" style={{ color: 'var(--primary)' }}>
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => deleteTransaction(transaction.id)} className="p-1.5 rounded bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors" style={{ color: 'var(--danger)' }}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-muted">
            <p className="text-lg">No transactions found.</p>
            <p className="text-sm">Try adjusting your filters or search.</p>
          </div>
        )}
      </div>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transactionToEdit={editingTransaction} 
      />
    </div>
  );
}
