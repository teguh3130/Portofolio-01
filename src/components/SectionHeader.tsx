interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`mb-10 max-w-2xl sm:mb-12 ${alignment}`}>
      <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-soft)] px-3 py-1 font-mono text-xs font-medium tracking-wider text-[var(--space-accent-cyan)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--space-accent-cyan)]" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--space-text-primary)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--space-text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
