import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { EASE, linesIn, linesOut, setLinesInitial } from '@/lib/animations';
import { splitText } from '@/lib/splitText';
import Logo from './ui/Logo';
import Social from './ui/Social';
import MenuOverlay, { labelsOf } from './MenuOverlay';
import HeaderMenu from './HeaderMenu';
import VectorLetters from './VectorLetters';
import { useSiteSettings } from '@/lib/useContent';

const $ = (root, sel) => [...root.querySelectorAll(sel)];

/*
 * `theme` mirrors the template's per-page header config:
 *   colorWhite   → light logo/burger over a dark hero
 *   stickyTheme  → background class applied once the header sticks
 *   overlayBg    → background class on the fullscreen overlay menu
 */
const Header = ({ theme = {} }) => {
  const { colorWhite = false, stickyTheme = 'bg-white', overlayBg = 'bg-white' } = theme;
  const { email, phone } = useSiteSettings();

  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);
  const [stack, setStack] = useState([]);

  const overlayRef = useRef(null);
  const openTl = useRef(null);
  const stackRef = useRef(stack);
  stackRef.current = stack;

  // The template toggled `header_sticky` from a ScrollMagic scene at offset 1px.
  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 1);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const els = useCallback(() => {
    const overlay = overlayRef.current;
    return {
      overlay,
      curtain: overlay.querySelector('.header__curtain'),
      letters: overlay.querySelector('.header__circle-letters'),
      vectors: $(overlay, '.vector-letter'),
      widgets: overlay.querySelector('.header__wrapper-overlay-widgets'),
      widgetSocial: overlay.querySelector('.header__wrapper-overlay-widgets .social'),
      widgetItems: $(overlay, '.header__wrapper-overlay-widgets ul li'),
      topLinks: $(overlay, '.menu-overlay > li > a'),
      subMenus: $(overlay, '.menu-overlay .sub-menu'),
      subLabels: $(overlay, '.menu-overlay .sub-menu > li > a > .menu-overlay__item-wrapper'),
      cols: [
        document.querySelector('.header__col-left'),
        document.querySelector('.header__col-menu'),
        document.querySelector('.header__col-right'),
      ].filter(Boolean),
      content: document.querySelector('.page-wrapper__content'),
    };
  }, []);

  /** Everything the open timeline animates from. Also the close timeline's end state. */
  const reset = useCallback(() => {
    const e = els();
    gsap.set(e.overlay, { autoAlpha: 0 });
    gsap.set(e.subMenus, { autoAlpha: 0, zIndex: -1, pointerEvents: 'none' });
    gsap.set(e.curtain, { y: '-110%' });
    gsap.set(e.letters, { autoAlpha: 0 });
    gsap.set(e.vectors, { autoAlpha: 0 });

    // Top-level entries reveal by line; sub-menu entries reveal by character.
    const topLabels = labelsOf(e.overlay.querySelector('.menu-overlay'));
    topLabels.forEach((el) => setLinesInitial(el));
    gsap.set($(e.overlay, '.menu-overlay > li > a .split-text__char'), {
      clearProps: 'transform',
      autoAlpha: 1,
    });
    gsap.set(
      e.subLabels.flatMap((el) => [...el.querySelectorAll('.split-text__line')]),
      { clearProps: 'transform', autoAlpha: 1 },
    );
    gsap.set(
      e.subLabels.flatMap((el) => [...el.querySelectorAll('.split-text__char')]),
      { x: 50, autoAlpha: 0 },
    );

    if (e.widgets) setLinesInitial(e.widgets);
    gsap.set(e.widgetSocial, { autoAlpha: 0, y: '100%' });
    gsap.set(e.widgetItems, { autoAlpha: 0, y: 50 });
  }, [els]);

  // Split the menu labels and widget text once, then park everything off-screen.
  useEffect(() => {
    const overlay = overlayRef.current;
    const splits = $(overlay, '.split-text').map((el) =>
      splitText(el, el.dataset.splitTextType || 'lines, words, chars'),
    );
    reset();
    return () => splits.forEach((s) => s.revert());
  }, [reset]);

  useEffect(() => {
    const e = els();
    openTl.current?.kill();
    const tl = gsap.timeline();
    openTl.current = tl;

    if (open) {
      tl.set(e.overlay, { autoAlpha: 1, zIndex: 500 }, '0')
        .to(e.curtain, { duration: 1.2, y: '0%', ease: EASE.expoInOut })
        .to(e.content, { duration: 1.2, y: '10vh', force3D: true, ease: EASE.expoInOut }, '-=1.2')
        .add(linesIn(e.topLinks, 1.2, 0.05), '-=0.6')
        .to(e.widgetItems, { duration: 0.6, autoAlpha: 1, y: 0, stagger: 0.03 }, '-=1.2')
        .add(linesIn(e.widgets, 1.2, 0.05), '-=1.2')
        .to(e.widgetSocial, { duration: 0.6, autoAlpha: 1, y: '0%' }, '-=1.2')
        .to(e.letters, { duration: 1.2, autoAlpha: 1 }, '-=1.2')
        .to(e.cols, { duration: 1.2, x: 30, autoAlpha: 0, ease: EASE.expoInOut }, '0')
        .to(e.content, { duration: 0.3, display: 'none' });
      return undefined;
    }

    // Closing. Skip on first mount — nothing has been revealed yet.
    if (!openTl.current || gsap.getProperty(e.overlay, 'autoAlpha') === 0) return undefined;

    const openSubLabels = stackRef.current.length ? e.subLabels : [];

    tl.timeScale(1.5)
      .set(e.overlay, { zIndex: 500 })
      .set(e.content, { y: '5vh', force3D: true, display: 'block' }, '0')
      .add(linesOut(e.topLinks, 1.2, 0.05, '-100%', EASE.power3InOut, true), '0')
      .add(linesOut(openSubLabels, 1.2, 0.05, '-100%', EASE.power3InOut, true), '0')
      .add(linesOut(e.widgets, 0.6), '0')
      .to(e.widgetSocial, { duration: 0.6, autoAlpha: 0, y: '-100%' }, '0')
      .to(e.widgetItems, { duration: 0.6, autoAlpha: 0, y: -30, stagger: 0.03 }, '0')
      .to(e.letters, { duration: 1.2, autoAlpha: 0 }, '0')
      .to(e.curtain, { duration: 1.2, y: '-110%', ease: EASE.expoInOut }, '0.6')
      .to(e.cols, { duration: 1.2, x: 0, autoAlpha: 1, ease: EASE.expoInOut }, '0.6')
      .to(e.content, { duration: 1.2, y: '0vh', force3D: true, ease: EASE.expoInOut }, '0.6')
      .add(() => {
        setStack([]);
        reset();
      });

    return undefined;
  }, [open, els, reset]);

  useEffect(() => {
    document.body.classList.toggle('body_lock-scroll', open);
    return () => document.body.classList.remove('body_lock-scroll');
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /*
   * The template morphed one SVG path into the hovered letter with GSAP's
   * commercial MorphSVG plugin. Without it, cross-fade between the 36 glyphs.
   */
  const showLetter = useCallback(
    (letter) => {
      const overlay = overlayRef.current;
      if (!overlay || !open) return;
      const vectors = $(overlay, '.vector-letter');
      gsap.to(vectors, { autoAlpha: 0, duration: 0.3, ease: EASE.expoInOut, overwrite: true });
      if (!letter) return;
      const target = overlay.querySelector(`#vector-${letter.toUpperCase()}`);
      if (target) {
        gsap.fromTo(
          target,
          { scale: 0.9, transformOrigin: 'center center' },
          { autoAlpha: 1, scale: 1, duration: 0.6, ease: EASE.expoInOut, overwrite: true },
        );
      }
    },
    [open],
  );

  const headerClasses = [
    'header',
    'header_fixed',
    colorWhite && !sticky ? 'header_color-white' : '',
    sticky ? `header_sticky ${stickyTheme}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClasses}>
      <div className="container-fluid header__controls">
        <div className="row justify-content-between align-items-center">
          <div className="col text-left header__col-left">
            <Logo onClick={() => setOpen(false)} />
          </div>

          {/* Inline nav on desktop; the burger + overlay take over below lg. */}
          <div className="col-auto text-center d-none d-lg-block header__col-menu">
            <HeaderMenu />
          </div>

          <div className="col-auto text-center d-lg-none">
            <div
              className={`header__burger${open ? ' header__burger_opened' : ''}`}
              onClick={() => setOpen((v) => !v)}
              role="button"
              tabIndex={0}
              aria-label="Toggle menu"
              aria-expanded={open}
              onKeyDown={(e) => e.key === 'Enter' && setOpen((v) => !v)}
            >
              <div className="header__burger-line" />
              <div className="header__burger-line" />
            </div>
          </div>

          <div className="col d-none d-lg-block text-right header__col-right">
            <Social />
          </div>
        </div>

        <div
          className="header__overlay-menu-back material-icons"
          onClick={() => setStack((s) => s.slice(0, -1))}
          style={{
            opacity: open && stack.length ? 1 : 0,
            visibility: open && stack.length ? 'visible' : 'hidden',
            transition: 'opacity .3s ease, transform .3s ease',
            transform: open && stack.length ? 'translateX(0)' : 'translateX(-10px)',
          }}
          role="button"
          tabIndex={0}
          aria-label="Back"
        >
          arrow_back
        </div>
      </div>

      <div
        className={`header__wrapper-overlay-menu container-fluid ${overlayBg}`}
        ref={overlayRef}
      >
        <MenuOverlay
          stack={stack}
          onDrill={setStack}
          onHoverLetter={showLetter}
          onNavigate={() => setOpen(false)}
        />

        <div className="header__wrapper-overlay-widgets">
          <div className="container-fluid">
            <div className="row justify-content-between">
              <div className="col-lg-4 text-left d-lg-none">
                <Social />
              </div>
              <div className="col-lg-4 text-center">
                {/* Anchor wraps the split target: splitText rebuilds innerHTML
                    from text nodes, so a nested <a> would be discarded. */}
                <a href={`mailto:${email}`}>
                  <p className="split-text" data-split-text-type="lines">
                    {email}
                  </p>
                </a>
              </div>
              <div className="col-lg-4 text-right">
                <p className="split-text" data-split-text-type="lines">
                  {phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <VectorLetters />

        <div className="header__curtain bg-ornament" />
      </div>
    </header>
  );
};

export default Header;
