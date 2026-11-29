import { useEffect, useRef, useState } from 'react';
import Swiper from '@/lib/swiper';
import { useHeroSlides } from '@/lib/useContent';

const AUTOPLAY_DELAY = 6000;
const SPEED = 1600;

/*
 * Full-bleed hero carousel: cross-faded slides with a slow Ken Burns drift.
 *
 * The active dot in the controls tracks the active slide. The Ken Burns
 * keyframes are CSS animations tied to the active slide, so they restart on
 * their own each time the active class moves to a new element.
 *
 * Slides come from Sanity (managed in the dashboard) with the hardcoded
 * HERO_SLIDES as fallback. The outer component owns the data and remounts the
 * inner Swiper via `key` when the live slides load, so Swiper always inits
 * against the final slide set.
 */
const HeroCarouselInner = ({ slides }) => {
  const containerRef = useRef(null);
  const swiperRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const swiper = new Swiper(containerRef.current, {
      loop: true,
      speed: SPEED,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      allowTouchMove: true,
      autoplay: { delay: AUTOPLAY_DELAY, disableOnInteraction: false },
    });
    swiperRef.current = swiper;

    const sync = () => setActive(swiper.realIndex);
    swiper.on('slideChange', sync);
    sync();

    return () => swiper.destroy(true, true);
  }, []);

  const goTo = (i) => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    // `loop` inserts duplicate slides, so target the real index.
    swiper.slideToLoop(i);
    swiper.autoplay?.start();
  };

  return (
    <>
      {/* The masthead reveal scales this wrapper 1.1 → 1, so the controls sit
          outside it as a sibling rather than scaling along with the image. */}
      <div className="section-masthead__background section-masthead__background_fullscreen">
        <div className="hero-carousel swiper-container" ref={containerRef}>
          <div className="swiper-wrapper">
            {slides.map((src) => (
              <div className="swiper-slide" key={src}>
                <div className="hero-carousel__img" style={{ backgroundImage: `url(${src})` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="overlay overlay_dark section-masthead__overlay" />
      </div>

      <div className="hero-carousel__controls">
        <div className="hero-carousel__nav">
          <div className="hero-carousel__dots">
            {slides.map((src, i) => (
              <button
                type="button"
                key={src}
                className={`hero-carousel__dot${
                  i === active ? ' hero-carousel__dot_active' : ''
                }`}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

/*
 * `key` on the inner component ties Swiper's lifecycle to the slide set: when
 * live slides replace the fallback, the inner remounts and Swiper re-inits
 * cleanly rather than mutating a live instance.
 */
const HeroCarousel = () => {
  const { slides } = useHeroSlides();
  return <HeroCarouselInner key={slides.join('|')} slides={slides} />;
};

export default HeroCarousel;
