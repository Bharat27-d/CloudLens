// ============================================
// CloudWise - Placeholder Pages
// ============================================

export function Resources() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[var(--cw-border)] bg-[var(--cw-surface-light)] p-8 text-center">
        <span className="text-5xl">☁️</span>
        <h2 className="mt-4 text-xl font-semibold text-[var(--cw-text)]">Cloud Resources</h2>
        <p className="mt-2 text-[var(--cw-text-muted)]">
          Resource management and inventory will be available here.
        </p>
        <div className="mt-4 inline-block rounded-full bg-[var(--cw-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--cw-primary)]">
          Coming Soon
        </div>
      </div>
    </div>
  );
}

export function Monitoring() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[var(--cw-border)] bg-[var(--cw-surface-light)] p-8 text-center">
        <span className="text-5xl">📊</span>
        <h2 className="mt-4 text-xl font-semibold text-[var(--cw-text)]">Monitoring</h2>
        <p className="mt-2 text-[var(--cw-text-muted)]">
          Real-time metrics and alerts will be displayed here.
        </p>
        <div className="mt-4 inline-block rounded-full bg-[var(--cw-secondary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--cw-secondary)]">
          Coming Soon
        </div>
      </div>
    </div>
  );
}

export function Settings() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[var(--cw-border)] bg-[var(--cw-surface-light)] p-8 text-center">
        <span className="text-5xl">⚙️</span>
        <h2 className="mt-4 text-xl font-semibold text-[var(--cw-text)]">Settings</h2>
        <p className="mt-2 text-[var(--cw-text-muted)]">
          Platform configuration and preferences will be managed here.
        </p>
        <div className="mt-4 inline-block rounded-full bg-[var(--cw-accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--cw-accent)]">
          Coming Soon
        </div>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold bg-gradient-to-r from-[var(--cw-gradient-start)] to-[var(--cw-gradient-end)] bg-clip-text text-transparent">
          404
        </h1>
        <p className="mt-3 text-lg text-[var(--cw-text-muted)]">Page not found</p>
        <a
          href="/"
          className="mt-6 inline-block rounded-lg bg-[var(--cw-primary)] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--cw-primary-hover)]"
        >
          Back to Dashboard
        </a>
      </div>
    </div>
  );
}
