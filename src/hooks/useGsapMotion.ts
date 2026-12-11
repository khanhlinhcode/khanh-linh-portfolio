import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap';

const CLEAR = 'transform,opacity';
const EASE_OUT = 'power3.out';

/** Elements that fade and rise as a staggered group when they enter the viewport. */
const BATCH_SELECTORS = ['.spec-row', '.timeline-block', '.projects-grid .project-card', '.info-block', '.cert-list > div'];

export function useGsapMotion(scope: RefObject<HTMLElement | null>, language: string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Section headings: masked line reveal.
        gsap.utils.toArray<HTMLElement>('.section-copy h2').forEach((title) => {
          SplitText.create(title, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            linesClass: 'split-line',
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 120,
                duration: 1,
                ease: 'power4.out',
                stagger: 0.09,
                scrollTrigger: { trigger: title, start: 'top 86%', once: true },
              }),
          });
        });

        BATCH_SELECTORS.forEach((selector) => {
          gsap.set(selector, { y: 28, opacity: 0 });
          ScrollTrigger.batch(selector, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, ease: EASE_OUT, stagger: 0.08, overwrite: true, clearProps: CLEAR }),
          });
        });

        // Project screenshots stand up from a tilted position as they scroll in.
        gsap.utils.toArray<HTMLElement>('.shot').forEach((shot) => {
          gsap.fromTo(
            shot.querySelector('img'),
            { y: 70, rotationX: 24, scale: 0.92, transformPerspective: 1400, transformOrigin: '50% 100%' },
            { y: 0, rotationX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: shot, start: 'top bottom', end: 'top 28%', scrub: 0.6 } },
          );
        });

        // Experience timeline: the rail draws with scroll, entries light up as they are reached.
        const rail = scope.current?.querySelector<HTMLElement>('.timeline-list');
        if (rail) {
          gsap.fromTo(rail, { '--rail': 0 }, { '--rail': 1, ease: 'none', scrollTrigger: { trigger: rail, start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
          gsap.utils.toArray<HTMLElement>('.timeline-block').forEach((block) => {
            ScrollTrigger.create({ trigger: block, start: 'top 68%', end: 'max', toggleClass: { targets: block, className: 'is-reached' } });
          });
        }

        // Late layout shifts (webfont, images) move trigger positions.
        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener('load', refresh);
        return () => window.removeEventListener('load', refresh);
      });

      return () => mm.revert();
    },
    { scope, dependencies: [language], revertOnUpdate: true },
  );
}
