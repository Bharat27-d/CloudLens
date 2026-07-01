import { useState, useEffect } from 'react';
import api from '../api/client';

// ============================================
// CloudWise - Dashboard Page
// ============================================

const statCards = [
  { label: 'Cloud Resources', value: '—', icon: '☁️', color: 'var(--cw-primary)' },
  { label: 'Active Alerts', value: '—', icon: '🔔', color: 'var(--cw-warning)' },
  { label: 'Cost This Month', value: '—', icon: '💰', color: 'var(--cw-success)' },
  { label: 'Health Score', value: '—', icon: '💚', color: 'var(--cw-secondary)' },
];

export default function Dashboard() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await api.get('/health');
        setHealth(res.data);
      } catch {
        setHealth(null);
      } finally {
        setLoading(false);
      }
    };
    fetchHealth();
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--cw-border)] bg-gradient-to-br from-[var(--cw-surface-light)] to-[var(--cw-surface)] p-8">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[var(--cw-primary)]/5 blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[var(--cw-secondary)]/5 blur-3xl"></div>
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--cw-text)]">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-[var(--cw-gradient-start)] to-[var(--cw-gradient-end)] bg-clip-text text-transparent">
              CloudWise
            </span>
          </h2>
          <p className="mt-2 max-w-xl text-[var(--cw-text-muted)]">
            Your intelligent cloud infrastructure management platform. Monitor resources, optimize
            costs, and maintain operational excellence.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, i) => (
          <div
            key={card.label}
            className="group relative overflow-hidden rounded-xl border border-[var(--cw-border)] bg-[var(--cw-surface-light)] p-5 transition-all duration-300 hover:border-[var(--cw-primary)]/30 hover:shadow-lg hover:shadow-[var(--cw-primary)]/5 animate-slide-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--cw-text-muted)]">{card.label}</p>
                <p className="mt-1 text-2xl font-bold text-[var(--cw-text)]">{card.value}</p>
              </div>
              <div
                className="flex h-12 w-12 items-center justify-center rounded-lg text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `color-mix(in srgb, ${card.color} 15%, transparent)` }}
              >
                {card.icon}
              </div>
            </div>
            <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-[var(--cw-primary)]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
          </div>
        ))}
      </div>

      {/* API Status Card */}
      <div className="rounded-xl border border-[var(--cw-border)] bg-[var(--cw-surface-light)] p-6">
        <h3 className="text-lg font-semibold text-[var(--cw-text)]">API Status</h3>
        <div className="mt-4">
          {loading ? (
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--cw-primary)] border-t-transparent"></div>
              <span className="text-sm text-[var(--cw-text-muted)]">Checking API health...</span>
            </div>
          ) : health ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--cw-success)]"></span>
                <span className="text-sm font-medium text-[var(--cw-success)]">
                  {health.status} — {health.service}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-[var(--cw-surface)] p-3">
                  <p className="text-[var(--cw-text-muted)]">Uptime</p>
                  <p className="font-mono font-medium text-[var(--cw-text)]">{health.uptime}</p>
                </div>
                <div className="rounded-lg bg-[var(--cw-surface)] p-3">
                  <p className="text-[var(--cw-text-muted)]">Environment</p>
                  <p className="font-mono font-medium text-[var(--cw-text)]">{health.environment}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--cw-danger)]"></span>
              <span className="text-sm text-[var(--cw-danger)]">
                API unreachable — Start the backend server
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
