import { SectionHeader } from '../components/SectionHeader';
import { SkillIcon } from '../components/SkillIcon';
import { useLanguage } from '../hooks/useLanguage';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <div className="space-y-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <div className="mb-4 flex items-center gap-3">
                <h3 className="font-display text-lg font-semibold text-[var(--space-text-primary)]">
                  {t.skills.categories[group.category]}
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-[#3B82F6]/30 to-transparent" />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="space-card space-card-hover flex items-start gap-3.5 rounded-2xl p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] text-[var(--space-accent-cyan)]">
                      <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-base font-semibold text-[var(--space-text-primary)]">
                        {skill.name}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--space-text-secondary)]">
                        {t.skills.descriptions[skill.iconKey] ?? skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
