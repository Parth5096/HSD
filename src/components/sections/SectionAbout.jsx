import { useEffect, useRef } from 'react';

/*
 * The three principles below deliberately mirror the heading's own words —
 * "personalized, sustainable spaces that tell a story" — so the section reads as
 * one thought rather than a disconnected stat block. Each one is marked by its
 * HSD letterform, which fades up when the section scrolls into view (see the
 * `.is-inview` rules in custom.css).
 *
 * The icons point at 192px copies of the originals in img/general (H/S/D.png):
 * those are 9000px square, ~1.6MB the three of them, which is far more than a
 * ~60px icon can use.
 */
const PILLARS = [
  {
    title: 'Human-Centric',
    text: 'Design begins with understanding people and their lifestyle.',
    icon: '/assets/img/general/pillar-h.png',
  },
  {
    title: 'Spatial Thinking',
    text: 'Every space is carefully planned to balance light, function, flow and emotion.',
    icon: '/assets/img/general/pillar-s.png',
  },
  {
    title: 'Design & Detail',
    text: 'Timeless design is defined not by excess, but by thoughtful detailing.',
    icon: '/assets/img/general/pillar-d.png',
  },
];

const SectionAbout = () => {
  const pillarsRef = useRef(null);

  // Draw the icons once the block enters view. Kept self-contained (a plain
  // IntersectionObserver) rather than hooked into the theme's GSAP timeline, so
  // it can't fight the parallax on the surrounding image/decor.
  useEffect(() => {
    const el = pillarsRef.current;
    if (!el) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.classList.add('is-inview');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-inview');
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // pt-large (not xlarge): the services strip above is now a compact band,
    // so the smaller fluid padding keeps the gap to this heading even.
    <section className="section section-about section_minus-mt section_pt-large section_pb bg-dark color-white overflow">
      <div className="container-fluid no-gutters">
        <div className="row no-gutters">
          <div className="col-lg-6 section-about__content order-lg-2">
            <header className="section-about__header">
              <div className="section__headline section-about__headline" />
              <h2 className="section-about__heading">
                <span className="section-about__heading-mark">Studio HSD</span> is built around the HSD philosophy
              </h2>
              <p className="section-about__attribution">
                Led by <span>Ar. Himanshu Sharma</span>
              </p>
              <div
                className="section-about__decor bg-dots"
                data-art-parallax="element"
                data-art-parallax-y="25%"
              />
            </header>

            <div className="about-pillars" ref={pillarsRef}>
              {PILLARS.map(({ title, text, icon }) => (
                <div className="about-pillar" key={title}>
                  {/* Decorative: the title right beside it carries the meaning. */}
                  <span className="about-pillar__icon">
                    <img src={icon} alt="" width="192" height="192" loading="lazy" decoding="async" />
                  </span>
                  <div className="about-pillar__body">
                    <h3 className="about-pillar__title">{title}</h3>
                    <p className="about-pillar__text">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 section-about__wrapper-img order-lg-1">
            {/*
             * No parallax here on purpose: the effect scales the image up and
             * clips it against an overflow-hidden box, which hid parts of the
             * artwork. The illustration has to read whole, so it is sized to
             * fit the column and the viewport instead.
             */}
            <div className="section-about__figure">
              {/* 1600px derivatives; the original was a 7560x9331 15MB JPEG. */}
              <picture>
                <source srcSet="/assets/img/sectionAbout/bg-1-opt.webp" type="image/webp" />
                <img
                  src="/assets/img/sectionAbout/bg-1-opt.jpg"
                  alt="Studio HSD residential elevation illustration"
                  width="1600"
                  height="1975"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAbout;
