import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import Seo, { absolute, breadcrumbs, SITE_URL } from '@/components/Seo';
import Lightbox from '@/components/ui/Lightbox';
import { useArtworks } from '@/lib/useContent';

/*
 * Artwork detail — the same layout as the project detail page (a left-aligned
 * editorial masthead, then every image in an equally sized tile two per row,
 * each opening the full image in a lightbox), but without the facts/meta strip:
 * an artwork has a medium, not a spec sheet. The eyebrow shows the medium in
 * place of the project's category.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

/* Prev/next wrap around the ordered list so navigation never dead-ends. */
const siblings = (artworks, slug) => {
  const i = artworks.findIndex((a) => a.slug === slug);
  if (i === -1) return { prev: null, next: null };
  const prev = artworks[(i - 1 + artworks.length) % artworks.length];
  const next = artworks[(i + 1) % artworks.length];
  return { prev, next };
};

/*
 * Build the view model from the card. Detail fields (hero/intro/lead/overview/
 * gallery) are carried on the artwork when authored in Sanity; without them the
 * hero falls back to the card's own image and there's no extra gallery, so an
 * artwork with only a title/medium/image still renders as a single tile.
 */
const viewModel = (card) => ({
  hero: card.hero || card.image,
  heroTile: card.heroTile || card.image,
  intro: card.intro || '',
  description: card.description || '',
  lead: card.lead || '',
  overview: card.overview || [],
  gallery: card.gallery || [],
});

const ArtworkDetailPage = () => {
  const { slug } = useParams();
  const { artworks, loading } = useArtworks();
  const [lightbox, setLightbox] = useState(null);
  const card = artworks.find((a) => a.slug === slug);

  // Wait for live data before deciding a slug is unknown; only then redirect.
  if (!card) return loading ? null : <Navigate to="/artworks" replace />;

  const vm = viewModel(card);
  const { prev, next } = siblings(artworks, slug);

  // One ordered set drives the grid and the lightbox: the artwork's own image
  // first, then the gallery, so a lightbox index maps straight onto tile order.
  const images = [{ src: vm.hero, tile: vm.heroTile, caption: card.title }, ...vm.gallery];

  return (
    <PageLayout theme={THEME} wrapperClass="bg-dark color-white" curtainClass="bg-dark-2">
      <Seo
        title={card.title}
        description={vm.intro || vm.description || vm.lead || `${card.title} — a ${card.medium} artwork by Studio HSD.`}
        image={vm.hero}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbs([
              ['Home', '/'],
              ['Artworks', '/artworks'],
              [card.title, `/artworks/${slug}`],
            ]),
            {
              '@type': 'VisualArtwork',
              name: card.title,
              artMedium: card.medium || undefined,
              description: vm.intro || vm.description || vm.lead || undefined,
              image: absolute(vm.hero),
              url: `${SITE_URL}/artworks/${slug}`,
              creator: { '@id': `${SITE_URL}/#organization` },
            },
          ],
        }}
      />
      {/* MASTHEAD */}
      <section className="section section-project-masthead bg-dark-2 color-white">
        <div className="container">
          <div className="project-masthead">
            <div className="project-masthead__eyebrow">{card.medium}</div>
            <h1 className="project-masthead__title">{card.title}</h1>
            {vm.intro && <p className="project-masthead__intro">{vm.intro}</p>}
            {vm.description && <p className="project-masthead__desc">{vm.description}</p>}
            <span className="project-masthead__rule" />
          </div>
        </div>
      </section>

      {/* IMAGE GRID — every image in an equal tile, two per row; click to preview */}
      <section className="section section-project-media bg-dark">
        <div className="container">
          <div className="project-grid project-grid_portrait">
            {images.map((img, i) => (
              <figure
                className="project-grid__item"
                key={img.src}
                onClick={() => setLightbox(i)}
              >
                <div className="project-grid__media">
                  <img
                    src={img.tile || img.src}
                    alt={img.caption || ''}
                    loading={i > 1 ? 'lazy' : undefined}
                  />
                  <span className="project-media__zoom material-icons">zoom_in</span>
                </div>
                {img.caption && (
                  <figcaption className="project-grid__caption">{img.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* PREV / ALL / NEXT */}
      <nav className="section section-project-nav bg-dark-2">
        <div className="row no-gutters project-nav__row">
          <Link
            className="col-md-5 project-nav__side project-nav__side_prev"
            to={`/artworks/${prev.slug}`}
          >
            <i className="material-icons project-nav__arrow">keyboard_arrow_left</i>
            <span className="project-nav__meta">
              <span className="project-nav__eyebrow">Previous</span>
              <span className="project-nav__title">{prev.title}</span>
            </span>
          </Link>

          <Link className="col-md-2 project-nav__all" to="/artworks">
            <span className="project-nav__all-icon material-icons">apps</span>
            <span className="project-nav__all-label">All Artworks</span>
          </Link>

          <Link
            className="col-md-5 project-nav__side project-nav__side_next"
            to={`/artworks/${next.slug}`}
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

export default ArtworkDetailPage;
