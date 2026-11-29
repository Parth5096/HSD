import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';

/*
 * The tall "big" gallery card: a portrait image with the title and medium
 * beneath it. (The template's decorative oversized first-letter was removed —
 * the gallery reads as a clean wall of work.)
 *
 * Like FigurePortfolio, the text is plain (not split-text) and the hover is
 * static CSS rather than GSAP parallax: the grid remounts when live Sanity
 * content arrives, and the one-shot animation hooks in PageLayout only run once,
 * so anything they wired would be lost on that swap. CSS hover/reveal survives it.
 *
 * The card links to the artwork detail page (/artworks/:slug).
 */
const FigurePortfolioBig = ({ artwork, eager = false }) => {
  return (
    <Link
      className="figure-portfolio figure-portfolio-big"
      to={`/artworks/${artwork.slug}`}
    >
      <div className="figure-portfolio-big__wrapper-img">
        <div className="figure-portfolio-big__wrapper-img-inner">
          <LazyImage src={artwork.image} width={1200} height={1800} alt={artwork.title} eager={eager} />
        </div>
      </div>

      <div className="figure-portfolio-big__content">
        <h4 className="figure-portfolio-big__heading">{artwork.title}</h4>
        <div className="figure-portfolio-big__category">{artwork.medium}</div>
      </div>
    </Link>
  );
};

export default FigurePortfolioBig;
