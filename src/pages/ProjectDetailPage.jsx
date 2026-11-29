import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import Seo, { absolute, breadcrumbs, SITE_URL } from '@/components/Seo';
import Lightbox from '@/components/ui/Lightbox';
import { getProjectDetail } from '@/data/projects';
import { useProjects } from '@/lib/useContent';

/*
 * Project detail modelled on the project-1 template (cassio/html/project-1.html):
 * a left-aligned editorial masthead, a two-column description, then every image
 * (the project's own, then the gallery) in a masonry of uniform columns. Each
 * tile keeps its own image's proportions, so a portrait render is shown whole
 * instead of being cropped into a landscape frame; clicking one opens the
 * full-resolution image in the lightbox.
 *
 * Dark chrome so the white header nav stays legible; NavLink keeps "Projects"
 * active here because /projects is a prefix of /projects/:slug.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

/* Prev/next wrap around the ordered list so navigation never dead-ends. */
const siblings = (projects, slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: null, next: null };
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return { prev, next };
};

/*
 * Merge the card (title/category/image — from the live projects list, so any
 * slug the cards link to resolves here) with authored detail content when it
 * exists. Without authored content the hero falls back to the card's own image
 * and there is no extra gallery, so an undocumented project still renders.
 */
const viewModel = (card, detail) => {
  const cardImage = card.thumbVertical || card.thumb;
  return {
    hero: detail?.hero || cardImage,
    heroTile: detail?.heroTile || card.thumb || cardImage,
    heroRatio: detail?.heroRatio || card.thumbRatio || 0,
    intro: detail?.intro || '',
    facts: detail?.facts || [],
    lead: detail?.lead || '',
    overview: detail?.overview || [],
    gallery: detail?.gallery || [],
  };
};

/* Two columns from tablet up, one on mobile — matching the rest of the site. */
const columnsFor = (width) => (width <= 767 ? 1 : 2);

const useColumnCount = () => {
  const [count, setCount] = useState(() =>
    columnsFor(typeof window === 'undefined' ? 1200 : window.innerWidth),
  );
  useEffect(() => {
    const onResize = () => setCount(columnsFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
};

/*
 * Masonry packing: walk the images in order and drop each one into whichever
 * column is currently shortest, so the columns end up level without any image
 * being cropped to fit. Heights are tracked as multiples of the column width
 * (a tile of ratio r is 1/r tall), which needs no measurement — the ratio comes
 * from Sanity's asset metadata, so the layout is right on the first paint.
 */
const packColumns = (images, count, measured) => {
  const columns = Array.from({ length: count }, () => []);
  const heights = new Array(count).fill(0);
  images.forEach((image, index) => {
    const ratio = image.ratio || measured[index] || 1;
    const target = heights.indexOf(Math.min(...heights));
    columns[target].push({ image, index, ratio });
    heights[target] += 1 / ratio;
  });
  return columns;
};

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const { projects, loading } = useProjects();
  const [lightbox, setLightbox] = useState(null);
  const columnCount = useColumnCount();
  // Locally-authored images carry no dimensions, so their ratio is read off the
  // decoded image and the set repacks once.
  const [measured, setMeasured] = useState({});
  const card = projects.find((p) => p.slug === slug);

  // Wait for live data before deciding a slug is unknown; only then redirect.
  if (!card) return loading ? null : <Navigate to="/projects" replace />;

  // Prefer detail authored in Sanity (carried on the card); fall back to the
  // local PROJECT_DETAILS content when a project has none yet.
  const hasSanityDetail =
    card.gallery?.length || card.overview?.length || card.intro || card.lead || card.facts?.length;
  const vm = viewModel(card, hasSanityDetail ? card : getProjectDetail(card));
  const { prev, next } = siblings(projects, slug);

  // One ordered set drives the grid and the lightbox: the project's own image
  // first, then the gallery, so a lightbox index maps straight onto tile order.
  const images = [
    { src: vm.hero, tile: vm.heroTile, ratio: vm.heroRatio, caption: card.title },
    ...vm.gallery,
  ];
  const meta = vm.facts.map((f) => f.value).filter(Boolean);
  const hasDescription = vm.lead || vm.overview.length > 0;

  return (
    <PageLayout theme={THEME} wrapperClass="bg-dark color-white" curtainClass="bg-dark-2">
      <Seo
        title={card.title}
        description={vm.intro || vm.lead || `${card.title} — a ${card.category} project by Studio HSD.`}
        image={vm.hero}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbs([
              ['Home', '/'],
              ['Projects', '/projects'],
              [card.title, `/projects/${slug}`],
            ]),
            {
              '@type': 'CreativeWork',
              name: card.title,
              genre: card.category,
              description: vm.intro || vm.lead || undefined,
              image: absolute(vm.hero),
              url: `${SITE_URL}/projects/${slug}`,
              creator: { '@id': `${SITE_URL}/#organization` },
            },
          ],
        }}
      />
      {/* MASTHEAD */}
      <section className="section section-project-masthead bg-dark-2 color-white">
        <div className="container">
          <div className="project-masthead">
            <div className="project-masthead__eyebrow">{card.category}</div>
            <h1 className="project-masthead__title">{card.title}</h1>
            {meta.length > 0 && (
              <div className="project-masthead__meta">
                {meta.map((m, i) => (
                  <span className="project-masthead__meta-item" key={i}>
                    {m}
                  </span>
                ))}
              </div>
            )}
            {vm.intro && <p className="project-masthead__intro">{vm.intro}</p>}
            <span className="project-masthead__rule" />
          </div>
        </div>
      </section>

      {/* DESCRIPTION (only when the project has authored copy) */}
      {/* {hasDescription && (
        <section className="section section-project-desc bg-dark">
          <div className="container">
            <div className="row justify-content-between project-desc__row">
              {vm.lead && (
                <div className="col-lg-5 project-desc__lead">
                  <h2 className="project-desc__lead-text">{vm.lead}</h2>
                </div>
              )}
              <div className="col-lg-6 project-desc__body">
                {vm.overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )} */}

      {/* IMAGE MASONRY — every image whole, at its own proportions; click to preview */}
      <section className="section section-project-media bg-dark">
        <div className="container">
          <div className="project-masonry">
            {packColumns(images, columnCount, measured).map((column, c) => (
              <div className="project-masonry__column" key={c}>
                {column.map(({ image, index, ratio }) => (
                  <figure
                    className="project-masonry__item"
                    key={image.src}
                    onClick={() => setLightbox(index)}
                  >
                    <div
                      className="project-masonry__media"
                      style={{ aspectRatio: String(ratio) }}
                    >
                      <img
                        src={image.tile || image.src}
                        alt={image.caption || ''}
                        loading={index > 1 ? 'lazy' : undefined}
                        onLoad={
                          image.ratio
                            ? undefined
                            : (e) => {
                                const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                                if (w && h) {
                                  setMeasured((prev) =>
                                    prev[index] ? prev : { ...prev, [index]: w / h },
                                  );
                                }
                              }
                        }
                      />
                      <span className="project-media__zoom material-icons">zoom_in</span>
                    </div>
                    {image.caption && (
                      <figcaption className="project-grid__caption">{image.caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREV / ALL / NEXT */}
      <nav className="section section-project-nav bg-dark-2">
        <div className="row no-gutters project-nav__row">
          <Link
            className="col-md-5 project-nav__side project-nav__side_prev"
            to={`/projects/${prev.slug}`}
          >
            <i className="material-icons project-nav__arrow">keyboard_arrow_left</i>
            <span className="project-nav__meta">
              <span className="project-nav__eyebrow">Previous</span>
              <span className="project-nav__title">{prev.title}</span>
            </span>
          </Link>

          <Link className="col-md-2 project-nav__all" to="/projects">
            <span className="project-nav__all-icon material-icons">apps</span>
            <span className="project-nav__all-label">All Projects</span>
          </Link>

          <Link
            className="col-md-5 project-nav__side project-nav__side_next"
            to={`/projects/${next.slug}`}
          >
            <span className="project-nav__meta">
              <span className="project-nav__eyebrow">Next</span>
              <span className="project-nav__title">{next.title}</span>
            </span>
            <i className="material-icons project-nav__arrow">keyboard_arrow_right</i>
          </Link>
        </div>
      </nav>

      <Lightbox
        images={images}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onIndexChange={setLightbox}
      />
    </PageLayout>
  );
};

export default ProjectDetailPage;
