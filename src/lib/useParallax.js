import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
 * Reproduces `data-art-parallax` from the theme.
 *
 * - data-art-parallax="background" | "image"  → scrubbed y-shift scaled by
 *   data-art-parallax-factor (negative moves against the scroll)
 * - data-art-parallax="element"               → y-shift by data-art-parallax-y
 */
export function useParallax(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-art-parallax]').forEach((el) => {
        const kind = el.dataset.artParallax;
        const scrub = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true };

        if (kind === 'element') {
          const y = el.dataset.artParallaxY || '25%';
          gsap.fromTo(el, { y: `-${y}` }, { y, ease: 'none', scrollTrigger: scrub });
          return;
        }

        const factor = parseFloat(el.dataset.artParallaxFactor || '0.1');
        const target = kind === 'background' ? el.querySelector('.art-parallax__bg') || el : el.firstElementChild || el;
        const shift = 100 * factor;

        gsap.set(target, { scale: 1 + Math.abs(factor) * 1.5 });
        gsap.fromTo(
          target,
          { yPercent: -shift },
          { yPercent: shift, ease: 'none', scrollTrigger: scrub },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [ref]);
}
