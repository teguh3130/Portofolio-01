import { Compass, Sparkles } from 'lucide-react';
import { MiniMusicPlayer } from '../components/MiniMusicPlayer';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../hooks/useLanguage';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function InterestsSection() {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  return (
    <section aria-label={t.interests.title} className="relative py-16 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow={t.interests.eyebrow}
          title={t.interests.title}
          subtitle={t.interests.subtitle}
        />

        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-card rounded-3xl p-6 sm:p-7 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5 text-[var(--space-text-primary)]">
              <Compass className="h-5 w-5 text-[var(--space-accent-cyan)]" />
              <h3 className="font-display text-lg font-semibold">
                {t.interests.heading}
              </h3>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.interests.items.map((interest) => (
                <li
                  key={interest}
                  className="flex items-start gap-2.5 rounded-2xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] p-3.5 text-sm text-[var(--space-text-primary)]"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--space-accent-cyan)]" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <MiniMusicPlayer />
          </div>
        </div>
      </div>
    </section>
  );
}
