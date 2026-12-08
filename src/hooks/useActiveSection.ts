import { useEffect, useState } from 'react';
import type { NavSectionId } from '../types/portfolio';

export function useActiveSection(sectionIds: NavSectionId[]): NavSectionId {
  const [activeSection, setActiveSection] = useState<NavSectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleRatios = new Map<NavSectionId, number>();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let bestId: NavSectionId | null = null;
          let bestRatio = 0;

          sectionIds.forEach((candidate) => {
            const ratio = visibleRatios.get(candidate) ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = candidate;
            }
          });

          if (bestId && bestRatio > 0) {
            setActiveSection(bestId);
          }
        },
        {
          rootMargin: '-20% 0px -35% 0px',
          threshold: [0.1, 0.25, 0.5, 0.75],
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds]);

  return activeSection;
}
