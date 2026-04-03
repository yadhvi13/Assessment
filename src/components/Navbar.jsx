import { Moon, Sun, Shield, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme, role, setRole } = useApp();

  return (
    <header className="flex flex-col md:flex-row justify-between items-center mb-12 animate-slide-up gap-4 mt-6">

      {/* Logo Pill */}
      <div
        className="card flex items-center gap-3 py-3 px-6 shadow-sm"
        style={{ borderRadius: 'var(--radius-full)', padding: '0.75rem 1.5rem', backdropFilter: 'blur(30px)' }}
      >
        <div className="bg-primary text-white p-2.5 rounded-full " style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', boxShadow: '0 4px 15px var(--primary-light)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23"></line>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
        </div>
        <span className="mr-2">
          <h1 className="text-2xl gap-3 font-bold tracking-tight bg-clip-text" style={{
            background: 'linear-gradient(90deg, var(--text-main), var(--primary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            paddingRight: '0.2rem'
          }}>
            MoneyMatrix

          </h1>
        </span>
      </div>

      {/* Controls Pill */}
      <div
        className="card flex items-center gap-2 py-2 px-4 shadow-sm"
        style={{ borderRadius: 'var(--radius-full)', padding: '0.5rem 1rem', backdropFilter: 'blur(30px)' }}
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full transition-all" style={{ background: 'rgba(0,0,0,0.03)' }}>
          {role === 'admin' ? <Shield size={16} className="text-primary" /> : <User size={16} className="text-muted" />}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-main)',
              outline: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div style={{ width: '1px', height: '20px', background: 'var(--border-color)' }}></div>

        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-full hover:bg-white/50 dark:hover:bg-black/30 transition-all border border-transparent"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={20} className="text-yellow-400 rounded-full" /> : <Moon size={20} className="text-indigo-600 rounded-full" />}
        </button>
      </div>

    </header>
  );
}
