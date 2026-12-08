import { ArrowUpRight, Eye } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import type { Project } from '../types/portfolio';
import { GitHubIcon } from './SocialIcon';
import { TechBadge } from './TechBadge';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const STATUS_STYLES: Record<Project['status'], string> = {
  'Active Development':
    'border-[#38BDF8]/50 bg-[#050816]/80 text-[#38BDF8]',
  Completed:
    'border-emerald-400/50 bg-[#050816]/80 text-emerald-300',
  Experiment:
    'border-amber-400/50 bg-[#050816]/80 text-amber-300',
};

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { t } = useLanguage();
  const localized = t.portfolio.projects[project.id];
  const shortDescription = localized?.shortDescription ?? project.shortDescription;

  return (
    <article className="space-card space-card-hover group flex h-full flex-col overflow-hidden rounded-3xl">
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--space-border)] bg-[#050816]">
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816]/75 via-transparent to-transparent" />
        <span
          className={`absolute top-3.5 right-3.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${STATUS_STYLES[project.status]}`}
        >
          {t.portfolio.statuses[project.status]}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="font-mono text-[11px] tracking-wide text-[var(--space-accent-cyan)] uppercase"
            >
              {t.portfolio.categories[cat]}
            </span>
          ))}
        </div>

        <h3 className="font-display text-xl font-bold text-[var(--space-text-primary)] transition-colors group-hover:text-[var(--space-accent-cyan)]">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--space-text-secondary)]">
          {shortDescription}
        </p>

        {/* Tech Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} label={tech} subtle />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--space-border)] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-all hover:bg-[#3B82F6]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{t.portfolio.detailsButton}</span>
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--space-border-strong)] bg-[var(--space-surface-muted)] px-3.5 py-2 text-xs font-medium text-[var(--space-accent-cyan)] transition-colors hover:bg-[var(--space-pill-bg)]"
            >
              <span>{t.portfolio.liveDemoButton}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-3.5 py-2 text-xs font-medium text-[var(--space-text-secondary)] transition-colors hover:border-[var(--space-border-strong)] hover:text-[var(--space-text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{t.portfolio.sourceCodeButton}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
