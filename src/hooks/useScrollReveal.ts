import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '.section-copy',
  '.summary-strip',
  '.about-card',
  '.skill-card',
  '.timeline-block',
  '.project-card',
  '.info-block',
  '.contact-panel',
  '.live-project-card',
].join(',');

const SETTLE_MS = 900;

export function useScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const timers = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.classList.add('is-revealed');
          const timer = window.setTimeout(() => {
            element.classList.remove('reveal', 'is-revealed');
            element.style.removeProperty('--reveal-delay');
            timers.delete(timer);
          }, SETTLE_MS);
          timers.add(timer);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const viewportBottom = window.innerHeight;
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
      if (element.getBoundingClientRect().top < viewportBottom) {
        return;
      }
      const siblings = Array.from(element.parentElement?.children ?? []).filter((child) => child.matches(REVEAL_SELECTOR));
      element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element), 4) * 70}ms`);
      element.classList.add('reveal');
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);
}
