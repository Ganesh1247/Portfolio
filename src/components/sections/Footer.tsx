import { ArrowUp } from 'lucide-react';

export function Footer({ onBackToTop }: { onBackToTop: () => void }) {
  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-xs text-[var(--ink-secondary)]">
            Designed &amp; built by{' '}
            <span className="font-semibold text-[var(--ink-primary)]">Koilada Ganesh</span> ·{' '}
            {new Date().getFullYear()}
          </p>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
