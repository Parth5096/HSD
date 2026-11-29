import { useEffect, useRef } from 'react';

/*
 * Mirrors the theme's lazy-image markup (`<img data-src="..." src="#">` inside a
 * `.lazy` wrapper). Each image observes ITSELF and swaps in the real source when
 * it nears the viewport, adding `.lazy_loaded` to drop the grey placeholder.
 *
 * Self-observation (rather than a single page-level pass) is deliberate: the
 * portfolio slider/grid remount when live Sanity content loads, and a one-time
 * observer would never see those replacement images — leaving them stuck on the
 * `#` placeholder. A per-image effect re-runs on every mount, so it can't miss.
 *
 * Pass `eager` for above-the-fold images that should skip the observer.
 */
const LazyImage = ({ src, width, height, alt = '', eager = false }) => {
  const imgRef = useRef(null);

  useEffect(() => {
    if (eager) return undefined;
    const img = imgRef.current;
    if (!img || !img.dataset.src) return undefined;

    const load = () => {
      const real = img.dataset.src;
      if (!real) return;
      img.src = real;
      delete img.dataset.src;
      const done = () => img.closest('.lazy')?.classList.add('lazy_loaded');
      if (img.complete) done();
      else img.addEventListener('load', done, { once: true });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            load();
            io.disconnect();
          }
        });
      },
      { rootMargin: '200px' },
    );
    io.observe(img);
    return () => io.disconnect();
  }, [eager, src]);

  return (
    <div className={`lazy${eager ? ' lazy_loaded' : ''}`} style={{ width: '100%' }}>
      <img
        ref={imgRef}
        {...(eager ? { src } : { 'data-src': src, src: '#' })}
        alt={alt}
        width={width}
        height={height}
        style={{ height: '100%', width: '100%', left: 0, top: 0 }}
      />
    </div>
  );
};

export default LazyImage;
