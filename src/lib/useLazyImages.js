import { useEffect } from 'react';

/*
 * The theme ships images as `<img data-src="..." src="#">` inside `.lazy`
 * wrappers, swapping in the real source and adding `.lazy_loaded` (which drops
 * the grey placeholder background) once it enters the viewport.
 */
export function useLazyImages(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const load = (img) => {
      const src = img.dataset.src;
      if (!src) return;
      img.src = src;
      delete img.dataset.src;
      const done = () => img.closest('.lazy')?.classList.add('lazy_loaded');
      if (img.complete) done();
      else img.addEventListener('load', done, { once: true });
    };

    const targets = [...root.querySelectorAll('img[data-src]')];
    if (!targets.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          load(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '200px' },
    );

    targets.forEach((img) => io.observe(img));
    return () => io.disconnect();
  }, [ref]);
}
