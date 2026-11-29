import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';

/*
 * The portfolio card, shared by the landing-page slider and the projects grid.
 * They differ only in thumbnail aspect ratio and the curtain/content colour.
 *
 * `figure-portfolio-item_hover` opts the card into the hover timeline wired up
 * by `useSectionAnimations`: the coloured curtain skews up over the image while
 * the category, heading and arrow stagger in.
 *
 * The whole card links to the project detail page (/projects/:slug); the same
 * <Link> serves both the landing slider and the projects grid.
 */
const FigurePortfolio = ({
  project,
  vertical = false,
  bg = 'bg-dark-3',
  eager = false,
}) => (
  <Link
    className="figure-portfolio figure-portfolio-item_hover"
    to={`/projects/${project.slug}`}
  >
    <div className="figure-portfolio__wrapper-img">
      {/* Grid cards keep the image's own proportions (see naturalTile in
          lib/sanity.js), so nothing is cropped; the width/height pair gives the
          box that shape before the image decodes, which is what lets Isotope
          lay the masonry out correctly on its first pass. The slider's tall
          card is a deliberate fixed crop and keeps its own numbers. */}
      <LazyImage
        src={vertical ? project.thumbVertical : project.thumb}
        width={vertical ? 1200 : 1000}
        height={vertical ? 1800 : Math.round(1000 / (project.thumbRatio || 1))}
        eager={eager}
      />
      <div className={`figure-portfolio__content ${bg}`}>
        {/* Title on top, category beneath it (both bold, white — see custom.css).
            The hover reveal is pure CSS (desktop only), so the heading is plain
            text rather than split-text: it survives the remount that happens when
            live Sanity content loads, which the JS/GSAP hook did not. */}
        <div className="figure-portfolio__header">
          <h3 className="figure-portfolio__heading">{project.title}</h3>
        </div>
        <div className="figure-portfolio__category">{project.category}</div>
        <div className={`figure-portfolio__curtain ${bg}`} />
      </div>
    </div>
  </Link>
);

export default FigurePortfolio;
