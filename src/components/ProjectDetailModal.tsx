import {
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Target,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import type { Project } from '../types/portfolio';
import { GitHubIcon } from './SocialIcon';
import { TechBadge } from './TechBadge';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const localized = t.portfolio.projects[project.id];
  const fullDescription = localized?.fullDescription ?? project.fullDescription;
  const objective = localized?.objective ?? project.objective;
  const features = localized?.features ?? project.features;
  const challengesAndSolutions =
    localized?.challengesAndSolutions ?? project.challengesAndSolutions;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md sm:p-6"
      style={{ backgroundColor: 'var(--space-modal-backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="space-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.portfolio.modal.closeAriaLabel}
          className="sticky top-0 float-right z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--space-border)] bg-[var(--space-surface)] text-[var(--space-text-secondary)] transition-colors hover:border-[var(--space-border-strong)] hover:text-[var(--space-text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="pr-12">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] px-3 py-0.5 font-mono text-xs text-[var(--space-accent-cyan)]">
              {t.portfolio.statuses[project.status]}
            </span>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="font-mono text-xs text-[var(--space-text-secondary)]"
              >
                • {t.portfolio.categories[cat]}
              </span>
            ))}
          </div>
          <h3
            id="project-modal-title"
            className="font-display text-2xl font-bold text-[var(--space-text-primary)] sm:text-3xl"
          >
            {project.title}
          </h3>
        </div>

        {/* Project Screenshot / Preview */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--space-border)] bg-[#050816]">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Full Description */}
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider text-[var(--space-accent-cyan)] uppercase">
              {t.portfolio.modal.descriptionHeading}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--space-text-secondary)] sm:text-base">
              {fullDescription}
            </p>
          </div>

          {/* Objective */}
          <div className="rounded-2xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[var(--space-text-primary)]">
              <Target className="h-4 w-4 text-[var(--space-accent-cyan)]" />
              <h4 className="font-display text-sm font-semibold">
                {t.portfolio.modal.objectiveHeading}
              </h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--space-text-secondary)]">
              {objective}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider text-[var(--space-accent-cyan)] uppercase">
              {t.portfolio.modal.featuresHeading}
            </h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] p-3 text-sm text-[var(--space-text-primary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--space-accent-cyan)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges & Solutions */}
          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider text-[var(--space-accent-cyan)] uppercase">
              {t.portfolio.modal.challengesHeading}
            </h4>
            <div className="mt-3 space-y-3">
              {challengesAndSolutions.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] p-4"
                >
                  <div className="flex items-start gap-2 text-sm font-medium text-[var(--space-text-primary)]">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--space-accent-cyan)]" />
                    <span>
                      {t.portfolio.modal.challengePrefix}: {item.challenge}
                    </span>
                  </div>
                  <p className="mt-2 pl-6 text-sm leading-relaxed text-[var(--space-text-secondary)]">
                    {t.portfolio.modal.solutionPrefix}: {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-display text-sm font-semibold tracking-wider text-[var(--space-accent-cyan)] uppercase">
              {t.portfolio.modal.technologiesHeading}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} label={tech} />
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--space-border)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-5 py-2.5 text-sm font-medium text-[var(--space-text-primary)] transition-colors hover:border-[var(--space-border-strong)] hover:text-[var(--space-accent-cyan)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.portfolio.modal.githubRepoButton}</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#3B82F6]"
                >
                  <span>{t.portfolio.liveDemoButton}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {!project.githubUrl && !project.liveUrl && (
                <p className="font-mono text-xs text-[var(--space-text-secondary)]">
                  {t.portfolio.modal.noLinksHintPrefix}{' '}
                  <code className="text-[var(--space-accent-cyan)]">
                    src/data/portfolioData.ts
                  </code>
                  .
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-[var(--space-border)] px-4 py-2 text-xs font-medium text-[var(--space-text-secondary)] transition-colors hover:text-[var(--space-text-primary)]"
            >
              {t.portfolio.modal.closeButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
