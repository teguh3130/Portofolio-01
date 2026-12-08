interface TechBadgeProps {
  label: string;
  subtle?: boolean;
}

export function TechBadge({ label, subtle = false }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
        subtle
          ? 'border border-[var(--space-border)] bg-[var(--space-surface-muted)] text-[var(--space-text-secondary)]'
          : 'border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] text-[var(--space-accent-cyan)]'
      }`}
    >
      {label}
    </span>
  );
}
