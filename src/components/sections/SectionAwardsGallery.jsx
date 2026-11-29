import LazyImage from '../ui/LazyImage';
import { useAwards } from '@/lib/useContent';

/*
 * Awards & recognition. A dark masthead followed by an image-forward card grid,
 * modelled on the reference architecture award pages and built from the blog
 * template's post-preview card (media on top, then the awarding body + title).
 *
 * Cards sit in the theme's responsive columns: 3-up on desktop, 2-up on tablet,
 * 1-up on mobile. Awards come from Sanity (managed in the dashboard) with the
 * hardcoded AWARDS as fallback.
 */
const SectionAwardsGallery = () => {
  const { awards } = useAwards();
  return (
    <section className="section section-awards-page bg-dark-2 color-white">
      <div className="section-awards-page__masthead text-center">
        <div className="container">
          <div className="awards-masthead">
            {/* <div className="awards-masthead__eyebrow">Recognition</div> */}
            <h1 className="awards-masthead__title">Awards &amp; Press</h1>
            <p className="awards-masthead__sub">
              A record of the honours, juries and features that have recognised the
              studio&rsquo;s work in architecture and interior design.
            </p>
          </div>
        </div>
      </div>

      <div className="section-awards-page__grid">
        <div className="container">
          <div className="row">
            {awards.map((award) => (
              <div className="col-lg-4 col-md-6 award-card__col" key={`${award.year}-${award.title}`}>
                <article className="award-card">
                  <div className="award-card__media">
                    <LazyImage src={award.image} width={960} height={720} alt={award.title} />
                    <span className="award-card__year">{award.year}</span>
                  </div>
                  <div className="award-card__body">
                    <div className="award-card__org">{award.org}</div>
                    <h3 className="award-card__title">{award.title}</h3>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAwardsGallery;
