import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

// Initial mock data with diverse categories
const initialTransactions = [
  { id: uuidv4(), date: new Date(Date.now() - 10 * 86400000).toISOString().split('T')[0], amount: 5000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: uuidv4(), date: new Date(Date.now() - 9 * 86400000).toISOString().split('T')[0], amount: 1500, category: 'Tech', type: 'expense', description: 'New Laptop' },
  { id: uuidv4(), date: new Date(Date.now() - 8 * 86400000).toISOString().split('T')[0], amount: 45, category: 'Transportation', type: 'expense', description: 'Uber' },
  { id: uuidv4(), date: new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0], amount: 120, category: 'Groceries', type: 'expense', description: 'Whole Foods' },
  { id: uuidv4(), date: new Date(Date.now() - 6 * 86400000).toISOString().split('T')[0], amount: 85, category: 'Utilities', type: 'expense', description: 'Electric Bill' },
  { id: uuidv4(), date: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0], amount: 750, category: 'Freelance', type: 'income', description: 'Client Project' },
  { id: uuidv4(), date: new Date(Date.now() - 4 * 86400000).toISOString().split('T')[0], amount: 50, category: 'Entertainment', type: 'expense', description: 'Movie night' },
  { id: uuidv4(), date: new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0], amount: 200, category: 'Shopping', type: 'expense', description: 'Clothing' },
  { id: uuidv4(), date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0], amount: 300, category: 'Health', type: 'expense', description: 'Pharmacy' },
  { id: uuidv4(), date: new Date(Date.now() - 1 * 86400000).toISOString().split('T')[0], amount: 35, category: 'Dining', type: 'expense', description: 'Lunch' },
  { id: uuidv4(), date: new Date().toISOString().split('T')[0], amount: 60, category: 'Transportation', type: 'expense', description: 'Gas Station' }
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [role, setRole] = useState(() => localStorage.getItem('role') || 'viewer'); // 'viewer' or 'admin'
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions_v2');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist role
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('transactions_v2', JSON.stringify(transactions));
  }, [transactions]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  
  const addTransaction = (t) => {
    setTransactions(prev => [{ ...t, id: uuidv4() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      role, setRole,
      transactions, addTransaction, deleteTransaction, updateTransaction
    }}>
      {children}
    </AppContext.Provider>
  );
};
