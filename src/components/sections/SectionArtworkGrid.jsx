import { useEffect, useRef } from 'react';
import Isotope from 'isotope-layout';
import imagesLoaded from 'imagesloaded';
import FigurePortfolioBig from '../ui/FigurePortfolioBig';
import { useArtworks } from '@/lib/useContent';

/*
 * The projects-grid-2 layout, repurposed as the artwork gallery: a dark masthead
 * followed by a three-column masonry of tall "big" cards. No filter tabs — the
 * grid-2 reference doesn't have them, so the gallery reads as one continuous wall
 * of work.
 */
const ITEM_CLASSES =
  'grid__item grid__item_desktop-4 grid__item_tablet-6 grid__item_mobile-12 grid__item_fluid-6';

const SectionArtworkGridInner = ({ artworks }) => {
  const gridRef = useRef(null);
  const iso = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    iso.current = new Isotope(grid, {
      itemSelector: '.js-grid__item',
      percentPosition: true,
      masonry: { columnWidth: '.js-grid__sizer' },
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

  return (
    <section className="section section-artwork bg-dark-2 color-white section_pb-small">
      <div className="section-artwork__masthead">
        <div className="container-fluid">
          <div className="artwork-masthead">
            <h1 className="artwork-masthead__title">Artworks</h1>
            <p className="artwork-masthead__sub">
              A gallery of original pieces — colour, form and texture explored
              across canvas, sculpture and the digital frame.
            </p>
          </div>
        </div>
      </div>

      <div className="section-artwork__wrapper-grid">
        <div className="container-fluid">
          <div className="grid grid_fluid-6" ref={gridRef}>
            <div className={`${ITEM_CLASSES} grid__sizer js-grid__sizer`} />
            {artworks.map((artwork) => (
              <div className={`${ITEM_CLASSES} js-grid__item`} key={artwork.slug}>
                {/* Eager: Isotope needs real image heights to lay out the masonry. */}
                <FigurePortfolioBig artwork={artwork} eager />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/*
 * Remount on data identity so Isotope re-inits against the live artworks (it
 * measures real DOM/image heights at construction, so it can't absorb an async
 * change to the item set in place).
 */
const SectionArtworkGrid = () => {
  const { artworks } = useArtworks();
  return (
    <SectionArtworkGridInner
      key={artworks.map((a) => a.slug).join('|')}
      artworks={artworks}
    />
  );
};

export default SectionArtworkGrid;
