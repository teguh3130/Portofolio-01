import type { Language } from '../data/translations';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (language: Language) => void;
}

const OPTIONS: { value: Language; label: string; title: string }[] = [
  { value: 'id', label: 'ID', title: 'Bahasa Indonesia (ID)' },
  { value: 'en', label: 'EN', title: 'English (EN)' },
];

export function LanguageSwitcher({ language, onChange }: LanguageSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Pilih bahasa / Select language"
      className="inline-flex items-center gap-0.5 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-muted)] p-1 transition-colors duration-300"
    >
      {OPTIONS.map(({ value, label, title }) => {
        const isSelected = language === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={title}
            title={title}
            onClick={() => onChange(value)}
            className={`inline-flex cursor-pointer items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide transition-all duration-200 ${
              isSelected
                ? 'bg-[#2563EB] text-[#F8FAFC] shadow-[0_0_12px_rgba(37,99,235,0.35)]'
                : 'text-[var(--space-text-secondary)] hover:text-[var(--space-text-primary)]'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
