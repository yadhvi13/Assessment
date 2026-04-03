import { useMemo } from 'react';
import { Lightbulb, AlertTriangle, TrendingUp, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Insights() {
  const { transactions } = useApp();

  const insights = useMemo(() => {
    if (!transactions.length) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');

    // Overall totals
    const totalExpense = expenses.reduce((sum, t) => sum + Number(t.amount), 0);
    const totalIncome = income.reduce((sum, t) => sum + Number(t.amount), 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    // Highest spending category
    const categories = {};
    expenses.forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + Number(t.amount);
    });

    let highestCategory = { name: 'None', amount: 0 };
    Object.keys(categories).forEach(cat => {
      if (categories[cat] > highestCategory.amount) {
        highestCategory = { name: cat, amount: categories[cat] };
      }
    });

    // Largest single expense
    const largestExpense = expenses.length > 0
      ? expenses.reduce((max, t) => Number(t.amount) > Number(max.amount) ? t : max, expenses[0])
      : null;

    return {
      highestCategory,
      totalExpense,
      savingsRate,
      largestExpense,
      isOverspending: totalExpense > totalIncome
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="card text-center text-muted py-8">
        No insights available. Add some transactions to see your financial patterns.
      </div>
    );
  }

  return (
    <div className="animate-slide-up delay-300">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <Lightbulb className="text-warning floating-icon" />
        Financial Insights
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card border-l-4" style={{ borderLeftColor: 'var(--primary)' }}>
          <div className="flex items-start gap-4">
            <div className="bg-primary-light p-4 rounded-full mt-1 floating-icon">
              <Trophy size={24} className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Top Spend Category</h3>
              <p className="text-muted mb-2">
                You've spent the most on <span className="font-bold text-main">{insights.highestCategory.name}</span>.
              </p>
              <p className="text-2xl font-bold">
                ${insights.highestCategory.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        <div className="card border-l-4" style={{ borderLeftColor: insights.savingsRate > 20 ? 'var(--success)' : 'var(--warning)' }}>
          <div className="flex items-start gap-4">
            <div className={`p-4 rounded-full mt-1 floating-icon delay-200 ${insights.savingsRate > 20 ? 'badge-success' : 'bg-yellow-100 dark:bg-yellow-900/30'}`} style={{ color: insights.savingsRate > 20 ? 'var(--success)' : 'var(--warning)' }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Savings Rate</h3>
              <p className="text-muted mb-2">
                {insights.savingsRate > 0
                  ? `You're saving ${insights.savingsRate.toFixed(1)}% of your income.`
                  : "You're currently spending more than you earn."}
              </p>
              <p className="text-2xl font-bold">
                {insights.savingsRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        {insights.largestExpense && (
          <div className="card border-l-4 md:col-span-2" style={{ borderLeftColor: 'var(--danger)' }}>
            <div className="flex items-start gap-4">
              <div className="badge-danger p-4 rounded-full mt-1 floating-icon delay-400" style={{ color: 'var(--danger)' }}>
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Largest Single Expense</h3>
                <p className="text-muted mb-2">
                  Your biggest single transaction was <span className="font-bold text-main">{insights.largestExpense.description}</span> on {new Date(insights.largestExpense.date).toLocaleDateString()}.
                </p>
                <p className="text-2xl font-bold danger-text">
                  ${Number(insights.largestExpense.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
