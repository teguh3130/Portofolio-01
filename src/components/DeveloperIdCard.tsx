import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function DeveloperIdCard() {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const [tilt, setTilt] = useState({ rotateX: 2, rotateY: -6 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 12).toFixed(2)),
      rotateY: Number((x * 14).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 2, rotateY: -6 });
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[310px] flex-col items-center sm:max-w-[330px]">
      {/* Ambient Cosmic Glow Behind Hanging Badge */}
      <div
        className="pointer-events-none absolute top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#38BDF8]/18 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Decorative Floating Stars */}
      <Sparkles
        className="animate-pulse-soft pointer-events-none absolute top-24 right-2 h-4 w-4 text-[var(--space-accent-cyan)]"
        aria-hidden="true"
      />
      <span
        className="animate-pulse-soft pointer-events-none absolute bottom-10 left-1 h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_12px_#3B82F6]"
        aria-hidden="true"
      />

      {/* Unified Hanging Assembly (Lanyard + Clip + Portrait Badge) */}
      <div className="animate-lanyard-sway flex flex-col items-center">
        {/* Dark Woven Lanyard Strap */}
        <div
          className="relative h-16 w-8 overflow-hidden rounded-b-sm border-x border-[#3B82F6]/25 bg-gradient-to-b from-[#020617] via-[#0F172A] to-[#1E293B] shadow-[0_6px_16px_rgba(2,6,23,0.45)] sm:h-24 sm:w-9"
          aria-hidden="true"
        >
          {/* Subtle woven center rib & edge stitching */}
          <div className="absolute inset-y-0 left-1.5 w-px bg-[#38BDF8]/20" />
          <div className="absolute inset-y-0 right-1.5 w-px bg-[#38BDF8]/20" />
          <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-[#020617]/80 to-transparent" />
        </div>

        {/* Metallic Clasp / Clip */}
        <div className="relative z-20 -mt-1 flex flex-col items-center" aria-hidden="true">
          <div className="h-3 w-7 rounded-t-md border border-[#94A3B8]/40 bg-gradient-to-b from-[#334155] to-[#0F172A] shadow-sm" />
          <div className="-mt-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#94A3B8]/65 bg-[#0B1120] shadow-inner" />
          <div className="-mt-1 h-4 w-5 rounded-b-md border border-[#94A3B8]/45 bg-gradient-to-b from-[#475569] to-[#1E293B] shadow-md" />
        </div>

        {/* Portrait Hanging Developer ID Card */}
        <div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${isHovered ? 1.02 : 1})`,
            transition: isHovered
              ? 'transform 0.12s ease-out, box-shadow 0.25s ease'
              : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease',
          }}
          className="space-card relative -mt-2.5 w-[268px] overflow-hidden rounded-[22px] p-4 shadow-[0_24px_48px_rgba(2,6,23,0.45)] ring-1 ring-[var(--space-border-strong)] sm:w-[292px] sm:p-5"
        >
          {/* Subtle top specular highlight */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#38BDF8]/12 to-transparent"
            aria-hidden="true"
          />

          {/* Lanyard Slot Cutout */}
          <div className="mb-3.5 flex justify-center">
            <div
              className="h-2.5 w-14 rounded-full border border-[var(--space-border-strong)] bg-[var(--space-bg)] shadow-inner"
              aria-hidden="true"
            />
          </div>

          {/* Card Header */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="block font-mono text-[10px] font-semibold tracking-[0.22em] text-[var(--space-accent-cyan)] uppercase">
                {t.idCard.portfolioLabel}
              </span>
              <h2 className="font-display mt-0.5 text-xl leading-none font-bold tracking-tight text-[var(--space-text-primary)] uppercase">
                {t.idCard.developerLabel}
              </h2>
            </div>
            <span className="rounded-md border border-[var(--space-border-strong)] bg-[var(--space-pill-bg)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--space-accent-cyan)]">
              {t.idCard.schoolTag}
            </span>
          </div>

          {/* Main Visual: Profile Photo + Vertical Side Tag */}
          <div className="mt-3.5 flex items-stretch gap-2.5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[var(--space-border-strong)] bg-[#050816] shadow-[0_0_24px_rgba(37,99,235,0.22)]">
              <img
                src={PROFILE.avatar}
                alt={`Foto profil ${PROFILE.name}`}
                className="aspect-[4/4.2] w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816]/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Vertical Badge Accent Strip */}
            <div
              className="flex w-7 shrink-0 items-center justify-center rounded-xl border border-[var(--space-border)] bg-[var(--space-surface-muted)] py-2"
              aria-hidden="true"
            >
              <span className="font-mono text-[9px] font-semibold tracking-[0.25em] text-[var(--space-accent-cyan)] uppercase [writing-mode:vertical-rl]">
                {t.idCard.verticalTag}
              </span>
            </div>
          </div>

          {/* Developer Identity Footer */}
          <div className="mt-4 border-t border-[var(--space-border)] pt-3.5">
            <p className="font-display text-lg leading-tight font-bold tracking-tight text-[var(--space-text-primary)]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--space-accent-cyan)]">
              {t.idCard.role}
            </p>

            {/* Decorative ID Bar Footer */}
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--space-text-secondary)] uppercase">
                {t.idCard.footerTag}
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-3 w-0.5 rounded-full bg-[var(--space-accent-cyan)]/70" />
                <span className="h-3 w-1 rounded-full bg-[var(--space-accent-cyan)]/40" />
                <span className="h-3 w-0.5 rounded-full bg-[var(--space-accent-cyan)]/80" />
                <span className="h-3 w-1.5 rounded-full bg-[#2563EB]/70" />
                <span className="h-3 w-0.5 rounded-full bg-[var(--space-accent-cyan)]/60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
