import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Isotope from 'isotope-layout';
import imagesLoaded from 'imagesloaded';
import FigurePortfolio from '../ui/FigurePortfolio';
import { useProjects } from '@/lib/useContent';

/*
 * Resolve a `?filter=` value (leading dot stripped, e.g. "interior-design") to a
 * filter value. Unknown or missing params fall back to "All" so a service
 * without matching projects still lands somewhere valid.
 */
const filterFromParam = (param, filters) => {
  if (!param) return '*';
  const match = filters.find((f) => f.value === `.${param}`);
  return match ? match.value : '*';
};

const ITEM_CLASSES =
  'grid__item grid__item_desktop-6 grid__item_tablet-6 grid__item_mobile-12 grid__item_fluid-3';

/*
 * Cards keep their image's own proportions, so a tall card beside a wide one
 * leaves the two columns ragged. Bucket cards by shape and emit each bucket
 * whole, so same-shaped cards land side by side. A bucket with an odd count
 * parks its last card in a trailing group, where the leftovers pair with each
 * other instead of breaking the next bucket's first pair. Editor order is kept
 * within a bucket, and buckets follow the order they first appear.
 */
const shapeOf = (ratio) => (ratio < 0.85 ? 'tall' : ratio > 1.2 ? 'wide' : 'square');

const pairByShape = (projects) => {
  const buckets = new Map();
  projects.forEach((project) => {
    const shape = shapeOf(project.thumbRatio || 1);
    if (!buckets.has(shape)) buckets.set(shape, []);
    buckets.get(shape).push(project);
  });
  const leftovers = [];
  const paired = [...buckets.values()].flatMap((bucket) => {
    if (bucket.length % 2) leftovers.push(bucket.pop());
    return bucket;
  });
  return paired.concat(leftovers);
};

const SectionPortfolioGridInner = ({ projects, filters }) => {
  const gridRef = useRef(null);
  const iso = useRef(null);
  const filterRefs = useRef([]);
  const underlineRef = useRef(null);
  const [searchParams] = useSearchParams();
  const filterParam = searchParams.get('filter');
  const [active, setActive] = useState(() => filterFromParam(filterParam, filters));

  // Keep the active tab in sync if the deep-link param changes (e.g. navigating
  // from one service to another). User clicks change `active`, not the URL, so
  // this only fires on real navigation.
  useEffect(() => {
    setActive(filterFromParam(filterParam, filters));
  }, [filterParam, filters]);

  useEffect(() => {
    const grid = gridRef.current;
    iso.current = new Isotope(grid, {
      itemSelector: '.js-grid__item',
      percentPosition: true,
      // Rows, not masonry: each pair starts on the same line, so a slight
      // ratio difference inside a pair can't drift the columns below it.
      layoutMode: 'fitRows',
    });

    // Images have no intrinsic height until decoded; relayout once they land.
    const loader = imagesLoaded(grid);
    const relayout = () => iso.current?.layout();
    loader.on('progress', relayout);
    loader.on('always', relayout);

    return () => {
      loader.off('progress', relayout);
      loader.off('always', relayout);
      iso.current?.destroy();
      iso.current = null;
    };
  }, []);

  useEffect(() => {
    iso.current?.arrange({ filter: active === '*' ? '*' : active });
  }, [active]);

  // Slide the underline to sit beneath the active filter label.
  const moveUnderline = useCallback(() => {
    const index = filters.findIndex((f) => f.value === active);
    const item = filterRefs.current[index];
    const underline = underlineRef.current;
    if (!item || !underline) return;

    const label = item.firstElementChild || item;
    const parent = underline.offsetParent || underline.parentElement;
    const left = label.getBoundingClientRect().left - parent.getBoundingClientRect().left;

    underline.style.width = `${label.offsetWidth}px`;
    underline.style.transform = `translateX(${left}px)`;
  }, [active, filters]);

  useLayoutEffect(() => {
    moveUnderline();
  }, [moveUnderline]);

  useEffect(() => {
    window.addEventListener('resize', moveUnderline);
    return () => window.removeEventListener('resize', moveUnderline);
  }, [moveUnderline]);

  return (
    <section className="section section-portfolio bg-white section_mt-small section_pb-small">
      <div className="section-portfolio__wrapper-tabs" style={{
        marginBottom: '0',
      }}>
        <div className="filter bg-off-white">
          <div className="filter__inner">
            <div className="container-fluid">
              <div className="projects-masthead">
                <h1 className="projects-masthead__title">Our Projects</h1>
                <p className="projects-masthead__sub">
                  Spaces that reflect our design philosophy.
                </p>
              </div>
              <div className="row justify-content-center filter__row">
                {filters.map((filter, i) => (
                  <div
                    key={filter.value}
                    ref={(el) => {
                      filterRefs.current[i] = el;
                    }}
                    className={`col-xl-auto col-12 filter__item${active === filter.value ? ' filter__item_active' : ''
                      }`}
                    onClick={() => setActive(filter.value)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActive(filter.value)}
                  >
                    <div>{filter.label}</div>
                  </div>
                ))}
                <div
                  className="filter__underline"
                  ref={underlineRef}
                  style={{ transition: 'transform .4s ease, width .4s ease' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-portfolio__wrapper-grid">
        <div className="container-fluid">
          <div className="grid grid_fluid-3" ref={gridRef}>
            {projects.map((project) => (
              <div
                className={`${ITEM_CLASSES} js-grid__item ${project.filter}`}
                key={project.slug}
              >
                {/* Eager: Isotope needs real image heights to size each row. */}
                <FigurePortfolio project={project} bg="bg-accent-secondary-4" eager />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/*
 * Remount on data identity so Isotope re-inits against the live projects (it
 * measures real DOM/image heights at construction, so it can't absorb an async
 * change to the item set in place).
 */
const SectionPortfolioGrid = () => {
  const { projects, filters } = useProjects();
  const paired = useMemo(() => pairByShape(projects), [projects]);
  return (
    <SectionPortfolioGridInner
      key={paired.map((p) => p.slug).join('|')}
      projects={paired}
      filters={filters}
    />
  );
};

export default SectionPortfolioGrid;
