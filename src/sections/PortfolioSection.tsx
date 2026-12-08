import { Award, ExternalLink, FileText } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { SectionHeader } from '../components/SectionHeader';
import { CERTIFICATES, PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { useLanguage } from '../hooks/useLanguage';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Project, ProjectCategory } from '../types/portfolio';

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLanguage();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <SectionHeader
          eyebrow={t.portfolio.eyebrow}
          title={t.portfolio.title}
          subtitle={t.portfolio.subtitle}
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label={t.portfolio.filterAriaLabel}
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-[#2563EB] text-[#F8FAFC] shadow-[0_0_20px_rgba(37,99,235,0.35)] ring-1 ring-[var(--space-border-strong)]'
                    : 'border border-[var(--space-border)] bg-[var(--space-surface-soft)] text-[var(--space-text-secondary)] hover:border-[var(--space-border-strong)] hover:text-[var(--space-text-primary)]'
                }`}
              >
                {t.portfolio.categories[category]}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>

        {/* Certificates & Achievements */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-3">
            <h3 className="font-display text-xl font-bold text-[var(--space-text-primary)] sm:text-2xl">
              {t.portfolio.certificatesSection.heading}
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-[#3B82F6]/30 to-transparent" />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CERTIFICATES.map((cert) => {
              const info = t.portfolio.certificatesSection.items[cert.id];
              if (!info) return null;

              return (
                <article
                  key={cert.id}
                  className="space-card space-card-hover flex h-full flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] text-[var(--space-accent-cyan)]">
                        <Award className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--space-accent-cyan)]">
                        {info.badge}
                      </span>
                    </div>

                    <h4 className="font-display text-lg leading-snug font-bold text-[var(--space-text-primary)]">
                      {info.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[var(--space-accent-cyan)]">
                      {info.issuer}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--space-text-secondary)]">
                      {info.date}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--space-text-secondary)]">
                      {info.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--space-border)] pt-4">
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#3B82F6]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>{t.portfolio.certificatesSection.viewFileButton}</span>
                    </a>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--space-border-strong)] bg-[var(--space-surface-muted)] px-3.5 py-2 text-xs font-medium text-[var(--space-accent-cyan)] transition-colors hover:bg-[var(--space-pill-bg)]"
                      >
                        <span>{t.portfolio.certificatesSection.verifyButton}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
