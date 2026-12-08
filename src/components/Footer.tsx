import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--space-border)] bg-[var(--space-surface-muted)] py-8 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--space-text-primary)]">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--space-text-secondary)]">
            © {CURRENT_YEAR} • {t.footer.tagline}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--space-border)] bg-[var(--space-surface)] px-4 py-2 text-xs font-medium text-[var(--space-text-secondary)] transition-colors hover:border-[var(--space-border-strong)] hover:text-[var(--space-accent-cyan)]"
        >
          <span>{t.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
