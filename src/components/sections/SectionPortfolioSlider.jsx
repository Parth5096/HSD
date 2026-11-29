import { useEffect, useRef } from 'react';
import Swiper from '@/lib/swiper';
import FigurePortfolio from '../ui/FigurePortfolio';
import { useProjects, useSiteSettings } from '@/lib/useContent';

/*
 * Options mirror the original `js-slider-projects` init from components.js:
 * 4 slides / no gap on desktop, 1.33 centered slides below 1024px, 1200ms speed.
 * Swiper 4 used max-width breakpoints; Swiper 6 uses min-width, hence the flip.
 *
 * Projects come from Sanity (managed in the dashboard) with the hardcoded
 * PROJECTS as fallback; the outer component remounts this via `key` when live
 * data loads so Swiper inits against the final slide set.
 *
 * Cards are the shared FigurePortfolio — the same component the projects grid
 * renders — so the two stay in step; only the thumbnail shape and curtain colour
 * differ, via props.
 */
const SectionPortfolioSliderInner = ({ projects }) => {
  const containerRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    const swiper = new Swiper(containerRef.current, {
      speed: 1200,
      slidesPerView: 1.33,
      spaceBetween: 20,
      centeredSlides: true,
      grabCursor: true,
      simulateTouch: true,
      allowTouchMove: true,
      touchStartPreventDefault: false,
      watchSlidesProgress: true,
      watchSlidesVisibility: true,
      observer: true,
      preloadImages: false,
      breakpoints: {
        1024: { slidesPerView: 4, spaceBetween: 30, centeredSlides: false },
      },
      navigation: { nextEl: nextRef.current, prevEl: prevRef.current },
    });

    return () => swiper.destroy(true, true);
  }, []);

  return (
    <section className="section section-portfolio bg-dark">
      <div className="swiper-container slider slider-projects" ref={containerRef}>
        <div className="swiper-wrapper">
          {projects.map((project) => (
            <div className="swiper-slide" key={project.slug}>
              <FigurePortfolio project={project} vertical bg="bg-dark-3" />
            </div>
          ))}
        </div>

        <div className="container slider__footer-relative">
          <div className="slider-projects__nav">
            <button
              type="button"
              className="slider__arrow slider-projects__arrow"
              ref={prevRef}
              aria-label="Previous slide"
            >
              <i className="material-icons">keyboard_arrow_left</i>
            </button>
            <button
              type="button"
              className="slider__arrow slider-projects__arrow"
              ref={nextRef}
              aria-label="Next slide"
            >
              <i className="material-icons">keyboard_arrow_right</i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/*
 * Which projects appear here is set in the dashboard (Site Settings → Selected
 * Projects), which also fixes their order. Slugs that no longer resolve to a
 * published project are skipped; with no selection the slider shows them all.
 */
const selected = (projects, featured) => {
  if (!featured) return projects;
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const picked = featured.map((slug) => bySlug.get(slug)).filter(Boolean);
  return picked.length ? picked : projects;
};

/* Remount on data identity so Swiper re-inits cleanly when live data loads. */
const SectionPortfolioSlider = () => {
  const { projects } = useProjects();
  const { featured } = useSiteSettings();
  const slides = selected(projects, featured);
  return (
    <SectionPortfolioSliderInner
      key={slides.map((p) => p.slug).join('|')}
      projects={slides}
    />
  );
};

export default SectionPortfolioSlider;
