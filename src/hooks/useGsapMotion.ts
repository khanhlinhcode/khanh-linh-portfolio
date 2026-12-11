import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap';

const CLEAR = 'transform,opacity';
const EASE_OUT = 'power3.out';

/** Elements that fade and rise as a staggered group when they enter the viewport. */
const BATCH_SELECTORS = ['.spec-row', '.skill-card', '.timeline-block', '.projects-grid .project-card', '.info-block', '.cert-list > div'];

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

        // Section leads read themselves in, word by word, as they cross the screen.
        gsap.utils.toArray<HTMLElement>('.section:not(.contact-section) .section-copy p').forEach((lead) => {
          SplitText.create(lead, {
            type: 'words',
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.words,
                { opacity: 0.16 },
                { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: lead, start: 'top 88%', end: 'top 55%', scrub: true } },
              ),
          });
        });

        // Project devices arrive from depth, each layer at its own speed.
        gsap.utils.toArray<HTMLElement>('.showcase').forEach((showcase) => {
          const scrollTrigger = { trigger: showcase, start: 'top bottom', end: 'center 52%', scrub: 0.8 };
          const tl = gsap.timeline({ scrollTrigger, defaults: { ease: 'power1.out' } });
          tl.fromTo(showcase.querySelector('.window'), { y: 90, rotationX: 22, rotationY: -10, scale: 0.88, transformPerspective: 1600 }, { y: 0, rotationX: 0, rotationY: 0, scale: 1 }, 0);
          tl.fromTo(showcase.querySelector('.phone'), { y: 240, rotationY: 24, rotation: 7, transformPerspective: 1200 }, { y: 0, rotationY: 0, rotation: 0 }, 0);
        });

        // Experience timeline: the rail draws with scroll, entries light up as they are reached.
        const rail = scope.current?.querySelector<HTMLElement>('.timeline-list');
        if (rail) {
          gsap.fromTo(rail, { '--rail': 0 }, { '--rail': 1, ease: 'none', scrollTrigger: { trigger: rail, start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
          gsap.utils.toArray<HTMLElement>('.timeline-block').forEach((block) => {
            ScrollTrigger.create({ trigger: block, start: 'top 68%', end: 'max', toggleClass: { targets: block, className: 'is-reached' } });
          });
        }

        // Pointer depth on devices and a soft spotlight on cards.
        const cleanups: Array<() => void> = [];
        if (window.matchMedia('(pointer: fine)').matches) {
          gsap.utils.toArray<HTMLElement>('.showcase').forEach((showcase) => {
            const tilt = showcase.querySelector<HTMLElement>('.showcase-tilt')!;
            gsap.set(tilt, { transformPerspective: 1600 });
            const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' });
            const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' });
            const move = (event: PointerEvent) => {
              const box = showcase.getBoundingClientRect();
              ry(((event.clientX - box.left) / box.width - 0.5) * 9);
              rx(((event.clientY - box.top) / box.height - 0.5) * -7);
            };
            const leave = () => {
              rx(0);
              ry(0);
            };
            showcase.addEventListener('pointermove', move);
            showcase.addEventListener('pointerleave', leave);
            cleanups.push(() => {
              showcase.removeEventListener('pointermove', move);
              showcase.removeEventListener('pointerleave', leave);
            });
          });

          gsap.utils.toArray<HTMLElement>('.info-block, .projects-grid .project-card, .skill-card, .about-layout .spec-row, .timeline-content').forEach((card) => {
            const move = (event: PointerEvent) => {
              const box = card.getBoundingClientRect();
              card.style.setProperty('--mx', `${event.clientX - box.left}px`);
              card.style.setProperty('--my', `${event.clientY - box.top}px`);
            };
            card.addEventListener('pointermove', move);
            cleanups.push(() => card.removeEventListener('pointermove', move));
          });
        }

        // Late layout shifts (webfont, images) move trigger positions.
        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener('load', refresh);
        return () => {
          window.removeEventListener('load', refresh);
          cleanups.forEach((cleanup) => cleanup());
        };
      });

      // Desktop: each project chapter holds still while the next one slides over it.
      mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
        const chapters = gsap.utils.toArray<HTMLElement>('.chapter');
        // A chapter taller than the screen sticks only after its end has been seen.
        const place = () =>
          chapters.forEach((chapter) => {
            chapter.style.top = `${Math.min(0, window.innerHeight - chapter.offsetHeight)}px`;
            chapter.style.position = 'sticky';
          });
        const observer = new ResizeObserver(place);
        chapters.forEach((chapter) => observer.observe(chapter));
        window.addEventListener('resize', place);
        place();

        chapters.slice(0, -1).forEach((chapter, index) => {
          const timeline = gsap.timeline({ scrollTrigger: { trigger: chapters[index + 1], start: 'top bottom', end: 'top top', scrub: true } });
          timeline.fromTo(chapter.querySelector('.chapter-inner'), { scale: 1 }, { scale: 0.9, ease: 'none' }, 0);
          timeline.fromTo(chapter.querySelector('.chapter-shade'), { opacity: 0 }, { opacity: 0.7, ease: 'none' }, 0);
        });

        return () => {
          observer.disconnect();
          window.removeEventListener('resize', place);
          chapters.forEach((chapter) => chapter.removeAttribute('style'));
        };
      });

      return () => mm.revert();
    },
    { scope, dependencies: [language], revertOnUpdate: true },
  );
}
