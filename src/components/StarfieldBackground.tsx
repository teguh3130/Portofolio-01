import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ResolvedTheme } from '../hooks/useTheme';

interface StarfieldBackgroundProps {
  theme: ResolvedTheme;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  alphaDelta: number;
  speedY: number;
  speedX: number;
  tintIndex: number;
}

const DARK_TINTS = ['#F8FAFC', '#38BDF8', '#93C5FD', '#E2E8F0'];
const LIGHT_TINTS = ['#2563EB', '#0284C7', '#64748B', '#3B82F6'];

export function StarfieldBackground({ theme }: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const createStars = (w: number, h: number): Star[] => {
      const count = Math.min(130, Math.max(55, Math.floor((w * h) / 14000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 1.4 + 0.45,
        alpha: Math.random() * 0.55 + 0.2,
        alphaDelta: (Math.random() - 0.5) * 0.008,
        speedY: -(Math.random() * 0.14 + 0.03),
        speedX: (Math.random() - 0.5) * 0.04,
        tintIndex: Math.floor(Math.random() * 4),
      }));
    };

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();
    let stars = createStars(width, height);
    const tints = theme === 'dark' ? DARK_TINTS : LIGHT_TINTS;
    const alphaScale = theme === 'dark' ? 1 : 0.42;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.y += star.speedY;
          star.x += star.speedX;
          star.alpha += star.alphaDelta;

          if (star.alpha <= 0.15 || star.alpha >= 0.85) {
            star.alphaDelta *= -1;
          }
          if (star.y < -4) star.y = height + 4;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = tints[star.tintIndex];
        ctx.globalAlpha = star.alpha * alphaScale;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    const handleResize = () => {
      setSize();
      stars = createStars(width, height);
      if (prefersReducedMotion) {
        drawFrame();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion, theme]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle radial space depth */}
      <div
        className={`absolute -top-40 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full blur-[130px] transition-opacity duration-500 ${
          theme === 'dark' ? 'opacity-30' : 'opacity-25'
        }`}
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(37,99,235,0.42) 0%, rgba(56,189,248,0.14) 45%, transparent 75%)'
              : 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(14,165,233,0.18) 45%, transparent 75%)',
        }}
      />
      <div
        className={`absolute bottom-0 right-[-10%] h-[420px] w-[480px] rounded-full blur-[130px] transition-opacity duration-500 ${
          theme === 'dark' ? 'opacity-20' : 'opacity-20'
        }`}
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(11,17,32,0) 70%)'
              : 'radial-gradient(circle, rgba(37,99,235,0.22) 0%, rgba(238,244,255,0) 70%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
