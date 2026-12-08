import { Menu, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { NAV_ITEMS } from '../data/portfolioData';
import type { ThemePreference } from '../hooks/useTheme';
import type { NavSectionId } from '../types/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  activeSection: NavSectionId;
  themePreference: ThemePreference;
  onThemeChange: (preference: ThemePreference) => void;
}

export function Navbar({
  activeSection,
  themePreference,
  onThemeChange,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        {/* Desktop & Tablet Floating Pill */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="nav-pill-glass mx-auto flex w-full items-center justify-between gap-2 rounded-full px-3 py-2 md:w-auto"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex shrink-0 items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold tracking-tight text-[var(--space-text-primary)] transition-colors hover:text-[var(--space-accent-cyan)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB]/20 text-[var(--space-accent-cyan)] ring-1 ring-[var(--space-border-strong)]">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <span className="font-display">Teguh.dev</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#2563EB]/20 text-[var(--space-text-primary)] shadow-[0_0_16px_rgba(56,189,248,0.2)] ring-1 ring-[var(--space-border-strong)]'
                        : 'text-[var(--space-text-secondary)] hover:bg-[#2563EB]/10 hover:text-[var(--space-text-primary)]'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {t.nav.items[item.id]}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Language + Theme Controls */}
          <div className="hidden shrink-0 items-center gap-1.5 md:flex">
            <LanguageSwitcher language={language} onChange={setLanguage} />
            <ThemeSwitcher
              preference={themePreference}
              onChange={onThemeChange}
              compact
            />
          </div>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-1.5 md:hidden">
            <LanguageSwitcher language={language} onChange={setLanguage} />
            <ThemeSwitcher
              preference={themePreference}
              onChange={onThemeChange}
              compact
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--space-text-secondary)] transition-colors hover:bg-[#2563EB]/10 hover:text-[var(--space-text-primary)]"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="nav-pill-glass mx-auto mt-2 max-w-5xl rounded-2xl p-2.5 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/20 text-[var(--space-accent-cyan)] ring-1 ring-[var(--space-border-strong)]'
                        : 'text-[var(--space-text-secondary)] hover:bg-[#2563EB]/10 hover:text-[var(--space-text-primary)]'
                    }`}
                  >
                    <span>{t.nav.items[item.id]}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--space-accent-cyan)]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--space-border)] px-3 pt-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--space-text-secondary)]">
                {t.nav.languageLabel}
              </span>
              <LanguageSwitcher language={language} onChange={setLanguage} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--space-text-secondary)]">
                {t.nav.themeLabel}
              </span>
              <ThemeSwitcher preference={themePreference} onChange={onThemeChange} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
