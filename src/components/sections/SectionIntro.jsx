import HeroCarousel from '../HeroCarousel';

/*
 * The carousel replaces the template's single parallax background image.
 * `data-art-parallax` is deliberately absent: the parallax hook would fight the
 * masthead's scale 1.1 → 1 reveal, and the Ken Burns drift already supplies the
 * motion. The `.section-masthead__background` wrapper is kept so that reveal
 * still targets it.
 */
const SectionIntro = () => (
  <section
    className="section section-intro section-masthead section-fullheight bg-dark color-white"
    data-os-animation="data-os-animation"
  >
    <div className="section-masthead__inner section-intro__inner section-fullheight__inner container">
      <header className="row section-intro__header section-masthead__header">
        <div className="col-lg-6">
          <h1
            className="section-masthead__heading section-intro__heading split-text"
            data-split-text-type="lines, words, chars"
            data-split-text-set="chars"
          >
            A Timeless Approach to Modern Living
          </h1>
          <p className="section-intro__lead">
            Designed around people, refined through purpose, and brought to life
            with thoughtful detailing.
          </p>
        </div>
        <div className="col-lg-6" />
      </header>
    </div>

    <HeroCarousel />
  </section>
);

export default SectionIntro;
