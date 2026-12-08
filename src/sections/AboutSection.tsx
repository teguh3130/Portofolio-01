import { GraduationCap, Layers, Terminal } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../hooks/useLanguage';
import { PROFILE, STATS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  const statCopy = [
    { label: t.about.stats.totalProjectsLabel, helper: t.about.stats.totalProjectsHelper },
    { label: t.about.stats.certificatesLabel, helper: t.about.stats.certificatesHelper },
    { label: t.about.stats.techExploredLabel, helper: t.about.stats.techExploredHelper },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Intro Column */}
          <div className="space-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--space-border-strong)] bg-[#050816] p-1">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full rounded-xl object-cover object-top"
                />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] px-3 py-1 font-mono text-xs text-[var(--space-accent-cyan)]">
                  <Terminal className="h-3 w-3" />
                  {t.about.schoolBadge}
                </span>
                <h3 className="font-display mt-2.5 text-2xl font-bold text-[var(--space-text-primary)]">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-[var(--space-text-secondary)]">
                  {t.about.availability}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--space-text-secondary)]">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--space-border)] pt-5">
              {t.about.focusAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-3 py-1.5 text-xs font-medium text-[var(--space-text-primary)]"
                >
                  <Layers className="h-3 w-3 text-[var(--space-accent-cyan)]" />
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Education & Real Stats Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Education Card */}
            <div className="space-card rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--space-pill-bg)] text-[var(--space-accent-cyan)] ring-1 ring-[var(--space-border-strong)]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-wider text-[var(--space-accent-cyan)] uppercase">
                      {t.about.educationEyebrow}
                    </p>
                    <h4 className="font-display text-base font-semibold text-[var(--space-text-primary)]">
                      {t.about.educationPeriod}
                    </h4>
                  </div>
                </div>
              </div>
              <h5 className="font-display text-lg font-bold text-[var(--space-text-primary)]">
                {t.about.educationInstitution}
              </h5>
              <p className="mt-1 text-sm font-medium text-[var(--space-accent-cyan)]">
                {t.about.educationProgram}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--space-text-secondary)]">
                {t.about.educationFocus}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="space-card flex items-center justify-between rounded-2xl px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--space-text-primary)]">
                      {statCopy[idx]?.label ?? stat.label}
                    </p>
                    <p className="text-xs text-[var(--space-text-secondary)]">
                      {statCopy[idx]?.helper ?? stat.helper}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-bold text-[var(--space-accent-cyan)]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
