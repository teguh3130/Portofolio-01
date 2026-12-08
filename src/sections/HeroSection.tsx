import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { DeveloperIdCard } from '../components/DeveloperIdCard';
import { SocialIcon } from '../components/SocialIcon';
import { useLanguage } from '../hooks/useLanguage';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

export function HeroSection() {
  const { t } = useLanguage();

  const handleExploreClick = () => {
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--space-border-strong)] bg-[var(--space-surface-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--space-accent-cyan)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.hero.greeting}</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.12] font-bold tracking-tight text-[var(--space-text-primary)] sm:text-5xl lg:text-6xl">
              {t.hero.headlinePrefix}{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#3B82F6] bg-clip-text text-transparent">
                {t.hero.headlineHighlight}
              </span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="font-display text-lg font-semibold text-[var(--space-text-primary)] sm:text-xl">
                {PROFILE.name}
              </p>
              <span className="rounded-full border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--space-accent-cyan)]">
                {t.hero.role}
              </span>
            </div>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--space-text-secondary)] sm:text-lg">
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleExploreClick}
                className="glow-blue inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:bg-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={t.hero.cvHref}
                download={t.hero.cvFilename}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-soft)] px-6 py-3 text-sm font-semibold text-[var(--space-text-primary)] transition-all duration-200 hover:border-[var(--space-border-strong)] hover:text-[var(--space-accent-cyan)]"
              >
                <Download className="h-4 w-4" />
                <span>{t.hero.downloadCvCta}</span>
              </a>
            </div>

            {/* Social Links (hanya ditampilkan jika tautan resmi tersedia) */}
            {SOCIAL_LINKS.some((social) => Boolean(social.href)) && (
              <div className="mt-8 flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--space-text-secondary)]">
                  {t.hero.connectLabel}
                </span>
                <div className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.filter((social) => Boolean(social.href)).map((social) => (
                    <a
                      key={social.handle ?? social.label}
                      href={social.href}
                      target={social.name === 'Email' ? undefined : '_blank'}
                      rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                      aria-label={social.label}
                      title={
                        social.handle ? `${social.label} (${social.handle})` : social.label
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--space-border)] bg-[var(--space-surface-soft)] text-[var(--space-text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--space-border-strong)] hover:text-[var(--space-accent-cyan)]"
                    >
                      <SocialIcon name={social.name} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Hanging Developer Identity Card */}
          <div className="lg:col-span-5">
            <DeveloperIdCard />
          </div>
        </div>
      </div>
    </section>
  );
}
