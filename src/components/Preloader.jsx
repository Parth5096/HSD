import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { EASE } from '@/lib/animations';
import Logo from './ui/Logo';

/*
 * Curtain preloader, ported from `PagePreloader` in components.js (timeScale 2).
 *
 * The inner accent curtain runs a 25s `preloader-load` keyframe in main.css that
 * scales it from 0 to full width — a progress bar. On load we freeze that
 * animation, snap it to full, then sweep both curtains off the top while the
 * page content rises from 10vh into place.
 */
const Preloader = ({ curtain = 'bg-dark' }) => {
  const [done, setDone] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const inner = root.querySelector('.preloader__curtain_inner');
    const outer = root.querySelector('.preloader__curtain_outer');
    const logo = root.querySelector('.preloader__wrapper-logo');
    const content = document.querySelector('.page-wrapper__content');

    if (content) gsap.set(content, { y: '10vh', force3D: true });

    const tl = gsap.timeline({ paused: true, onComplete: () => setDone(true) });
    tl.timeScale(2);

    tl.set(inner, { animationPlayState: 'paused' })
      .to(inner, {
        duration: 1.2,
        animation: 'none',
        scaleX: 1,
        transformOrigin: 'left center',
        ease: EASE.expoInOut,
      })
      .to(inner, { duration: 1.2, top: '0px', y: '0%', ease: EASE.expoInOut })
      .to(logo, { duration: 1.2, y: -50, ease: EASE.expoInOut }, '-=1.1')
      .set(logo, { autoAlpha: 0 })
      .to(inner, { duration: 1.2, y: '-102%', ease: EASE.expoInOut })
      .to(outer, { duration: 1.2, y: '-100%', ease: EASE.expoInOut }, '-=0.9');

    if (content) {
      tl.to(content, { duration: 2.4, y: '0vh', force3D: true, ease: EASE.expoInOut }, '-=1.9');
    }

    // Reveal on `load`, but never wait longer than MAX_WAIT: the load event
    // stalls behind every carousel/section image, and the reveal only needs
    // the first paint to be ready. Remaining images stream in behind the page.
    const MAX_WAIT = 2000;
    const start = () => tl.play();
    let timer;
    if (document.readyState === 'complete') start();
    else {
      window.addEventListener('load', start, { once: true });
      timer = setTimeout(start, MAX_WAIT);
    }

    // Deliberately not a gsap.context: reverting would restore the page content
    // to y:10vh right as the preloader unmounts.
    return () => {
      window.removeEventListener('load', start);
      clearTimeout(timer);
      tl.kill();
      if (content) gsap.set(content, { clearProps: 'transform' });
    };
  }, []);

  if (done) return null;

  return (
    <div className="preloader" ref={rootRef}>
      <div className={`preloader__curtain preloader__curtain_outer ${curtain}`} />
      <div className="preloader__content">
        <div className="preloader__curtain preloader__curtain_inner bg-accent-primary-1" />
        <div className="preloader__wrapper-logo">
          <Logo />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
