import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

/** Eased wheel scrolling driven by the GSAP ticker. Touch keeps native momentum. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const lenis = new Lenis({ autoRaf: false, lerp: 0.09, anchors: { offset: -84 } });
    const raf = (time: number) => lenis.raf(time * 1000);
    const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      unsubscribe();
      lenis.destroy();
    };
  }, []);
}
