import Navbar from './components/Navbar';
import DashboardOverview from './components/DashboardOverview';
import TransactionsView from './components/TransactionsView';
import Insights from './components/Insights';
import { Download } from 'lucide-react';
import { useApp } from './context/AppContext';

export default function App() {
  const { transactions } = useApp();

  const exportData = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `findash-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container min-h-screen py-6">
      <Navbar />

      <main className="flex flex-col gap-12">
        <DashboardOverview />
        
        <Insights />
        
        <TransactionsView />
      </main>

      <footer className="mt-16 py-8 border-t" style={{ borderColor: 'var(--border-color)' }}>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-muted text-sm">
          <p>© {new Date().getFullYear()} FinDash. All rights reserved.</p>
          <button 
            onClick={exportData} 
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <Download size={16} />
            Export Data (JSON)
          </button>
        </div>
      </footer>
    </div>
  );
}
