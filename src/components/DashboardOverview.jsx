import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateSummary, getCategoryData, getTimelineData } from '../utils/financeUtils';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="card" style={{ padding: '0.75rem', boxShadow: 'var(--card-shadow-hover)' }}>
        <p className="font-semibold mb-1">{label || payload[0].name}</p>
        <p className="text-primary font-bold">
          ${Number(payload[0].value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
    );
  }
  return null;
};

export default function DashboardOverview() {
  const { transactions } = useApp();

  const { income, expenses } = useMemo(() => calculateSummary(transactions), [transactions]);
  const balance = income - expenses;

  const categoryData = useMemo(() => getCategoryData(transactions), [transactions]);
  const timelineData = useMemo(() => getTimelineData(transactions), [transactions]);

  return (
    <div className="animate-slide-up delay-100">
      <h2 className="text-3xl font-bold mb-6">Overview</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-muted text-sm font-semibold mb-1 uppercase tracking-wider">Total Balance</p>
            <h3 className="text-3xl font-bold">${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          </div>
          <div className="bg-primary-light p-4 rounded-full floating-icon">
            <Wallet className="text-primary" size={28} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <p className="text-muted text-sm font-semibold mb-1 uppercase tracking-wider">Total Income</p>
            <h3 className="text-3xl font-bold success-text">${income.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          </div>
          <div className="badge-success p-4 rounded-full floating-icon delay-200" style={{ color: 'var(--success)' }}>
            <TrendingUp size={28} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <p className="text-muted text-sm font-semibold mb-1 uppercase tracking-wider">Total Expenses</p>
            <h3 className="text-3xl font-bold danger-text">${expenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          </div>
          <div className="badge-danger p-4 rounded-full floating-icon delay-400" style={{ color: 'var(--danger)' }}>
            <TrendingDown size={28} />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8 p-6">
        <div className="card md:col-span-2">
          <h3 className="text-lg font-semibold mb-4 text-muted">Balance Trend</h3>
          <div style={{ height: '300px' }}>
            {timelineData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="balance" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted">No data available</div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4 text-muted">Expenses by Category</h3>
          <div style={{ height: '300px' }}>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: 'var(--text-main)' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted">No expense data</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
