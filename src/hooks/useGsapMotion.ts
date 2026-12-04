import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap';

const CLEAR = 'transform,opacity';
const EASE_OUT = 'power3.out';
const EASE_TEXT = 'power4.out';

/** Elements that fade and rise as a staggered group when they enter the viewport. */
const BATCH_SELECTORS = [
  '.summary-strip > div',
  '.spec-row',
  '.timeline-block',
  '.project-card',
  '.info-block',
  '.cert-list > div',
  '.contact-panel',
];

/** Split a heading into masked lines and slide each line up into place. */
function revealLines(element: Element, vars: gsap.TweenVars = {}) {
  SplitText.create(element, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    linesClass: 'split-line',
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 120,
        duration: 1,
        ease: EASE_TEXT,
        stagger: 0.09,
        ...vars,
      }),
  });
}

export function useGsapMotion(scope: RefObject<HTMLElement | null>, language: string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const heading = scope.current?.querySelector('#hero-title');

        // 1. Hero intro: headline lines, supporting copy, then the showcase card.
        if (heading) {
          revealLines(heading, { delay: 0.1 });
        }
        gsap.from('.hero-title, .hero-text, .hero-actions > *, .hero-footer span', {
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: EASE_OUT,
          stagger: 0.07,
          delay: 0.4,
          clearProps: CLEAR,
        });
        gsap.from('.hero-showcase', {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: EASE_OUT,
          delay: 0.3,
          clearProps: CLEAR,
        });

        // 2. Section headings: masked line reveal, description follows.
        gsap.utils.toArray<HTMLElement>('.section-copy').forEach((copy) => {
          const trigger = { trigger: copy, start: 'top 86%', once: true };
          const title = copy.querySelector('h2');
          const description = copy.querySelector('p');

          if (title) {
            revealLines(title, { scrollTrigger: trigger });
          }
          if (description) {
            gsap.from(description, {
              y: 20,
              opacity: 0,
              duration: 0.9,
              delay: 0.18,
              ease: EASE_OUT,
              clearProps: CLEAR,
              scrollTrigger: trigger,
            });
          }
        });

        // 3. Cards, rows, and columns rise in small staggered groups.
        BATCH_SELECTORS.forEach((selector) => {
          gsap.set(selector, { y: 32, opacity: 0 });
          ScrollTrigger.batch(selector, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: EASE_OUT,
                stagger: 0.09,
                overwrite: true,
                clearProps: CLEAR,
              }),
          });
        });

        // 4. Skill names settle in one by one.
        gsap.utils.toArray<HTMLElement>('.skill-inline').forEach((list) => {
          gsap.from(list.children, {
            y: 10,
            opacity: 0,
            duration: 0.6,
            ease: EASE_OUT,
            stagger: 0.03,
            clearProps: CLEAR,
            scrollTrigger: { trigger: list, start: 'top 92%', once: true },
          });
        });

        // 5. Experience timeline: the rail draws with scroll, nodes light up as they are reached.
        const rail = scope.current?.querySelector<HTMLElement>('.timeline-list');
        if (rail) {
          gsap.fromTo(
            rail,
            { '--rail': 0 },
            {
              '--rail': 1,
              ease: 'none',
              scrollTrigger: { trigger: rail, start: 'top 65%', end: 'bottom 65%', scrub: 0.4 },
            },
          );
          gsap.utils.toArray<HTMLElement>('.timeline-block').forEach((block) => {
            ScrollTrigger.create({
              trigger: block,
              start: 'top 62%',
              end: 'max',
              toggleClass: { targets: block, className: 'is-reached' },
            });
            ScrollTrigger.create({
              trigger: block,
              start: 'top 62%',
              end: 'bottom 62%',
              toggleClass: { targets: block, className: 'is-current' },
            });
          });
        }

        // 6. Hero drifts up and softens as it scrolls away (desktop only).
        mm.add('(min-width: 900px)', () => {
          gsap.to('.hero-inner', {
            y: -56,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
          });
        });

        // Late layout shifts (webfont, avatar) move trigger positions.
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
