import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// ============================================
// CloudWise - Main Layout Component
// ============================================

const navItems = [
  { name: 'Dashboard', path: '/', icon: '⚡' },
  { name: 'Resources', path: '/resources', icon: '☁️' },
  { name: 'Monitoring', path: '/monitoring', icon: '📊' },
  { name: 'Settings', path: '/settings', icon: '⚙️' },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--cw-surface)]">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } flex flex-col border-r border-[var(--cw-border)] bg-[var(--cw-surface-light)] transition-all duration-300 ease-in-out`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-[var(--cw-border)] px-4">
          {sidebarOpen && (
            <span className="bg-gradient-to-r from-[var(--cw-gradient-start)] to-[var(--cw-gradient-end)] bg-clip-text text-xl font-bold text-transparent">
              CloudWise
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 text-[var(--cw-text-muted)] transition-colors hover:bg-[var(--cw-surface-lighter)] hover:text-[var(--cw-text)]"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--cw-primary)]/10 text-[var(--cw-primary)] shadow-sm'
                    : 'text-[var(--cw-text-muted)] hover:bg-[var(--cw-surface-lighter)] hover:text-[var(--cw-text)]'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {sidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-[var(--cw-border)] p-3">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--cw-primary)] to-[var(--cw-accent)] text-sm font-bold text-white">
              CW
            </div>
            {sidebarOpen && (
              <div>
                <p className="text-sm font-medium text-[var(--cw-text)]">CloudWise</p>
                <p className="text-xs text-[var(--cw-text-muted)]">v1.0.0</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[var(--cw-border)] bg-[var(--cw-surface-light)]/80 px-6 backdrop-blur-md">
          <h1 className="text-lg font-semibold text-[var(--cw-text)]">
            {navItems.find((item) => item.path === location.pathname)?.name || 'CloudWise'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cw-success)]/10 px-3 py-1 text-xs font-medium text-[var(--cw-success)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--cw-success)]"></span>
              System Online
            </span>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 animate-fade-in">{children}</div>
      </main>
    </div>
  );
}
