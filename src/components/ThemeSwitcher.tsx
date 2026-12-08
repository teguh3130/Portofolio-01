import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemePreference } from '../hooks/useTheme';

interface ThemeSwitcherProps {
  preference: ThemePreference;
  onChange: (preference: ThemePreference) => void;
  compact?: boolean;
}

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Moon }[] = [
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'auto', label: 'Auto', Icon: Monitor },
];

export function ThemeSwitcher({
  preference,
  onChange,
  compact = false,
}: ThemeSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Pilih tema tampilan"
      className="inline-flex items-center gap-0.5 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-muted)] p-1 transition-colors duration-300"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const isSelected = preference === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`Tema ${label}`}
            title={`Tema ${label}`}
            onClick={() => onChange(value)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 ${
              isSelected
                ? 'bg-[#2563EB] text-[#F8FAFC] shadow-[0_0_12px_rgba(37,99,235,0.35)]'
                : 'text-[var(--space-text-secondary)] hover:text-[var(--space-text-primary)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
