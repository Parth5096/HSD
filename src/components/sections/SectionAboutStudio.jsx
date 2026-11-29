/*
 * About — a full-viewport editorial spread: compact centred masthead over a
 * rounded two-panel card (portrait | story + services). The section fills the
 * screen and vertically centres, with height-aware type so the whole card
 * stays visible on laptop displays without scrolling.

 */
const PARAGRAPHS = [
  'Studio HSD is a multidisciplinary architecture and interior design studio that approaches every project with a fresh perspective and thoughtful intent. Every project develops its own design language through a careful understanding of its context, aspirations, and way of living.',
  'This philosophy shapes every stage of our process. From the broader architectural vision to the smallest crafted detail, every decision is made with precision, clarity, and respect for the whole. By integrating architecture, interiors, materials, and bespoke design into a seamless experience, we create spaces that feel balanced, timeless, and deeply authentic.',
  'We do not define a project’s importance by its size or complexity. What draws us to a commission is its intent—the story it carries, the people it serves, and the possibility of creating something meaningful. When a project resonates with us, we give it our complete attention, regardless of scale.'
];

const SERVICES = ['Architecture', 'Interior Design', 'Project Management'];

const SectionAboutStudio = () => (
  <section className="section section-about-studio bg-dark-2 color-white">
    <div className="container about-studio__container">
      <div className="about-masthead">
        <div className="about-masthead__eyebrow">Who We Are</div>
        <h1 className="about-masthead__title">About Studio HSD</h1>
        {/* <p className="about-masthead__sub">
          An architecture and interior design practice telling stories through
          space, light and material.
        </p> */}
      </div>

      <div className="about-card">
        {/* Left: portrait + founder caption over a bottom scrim */}
        <div className="about-card__media">
          {/*
           * Served from 1600px-wide derivatives: the original was a 7749x10347
           * JPEG whose decode alone froze the page on open.
           */}
          <picture>
            <source srcSet="/assets/img/general/about-01.webp" type="image/webp" />
            <img
              src="/assets/img/general/about-01.jpg"
              alt="Ar. Himanshu Sharma — Studio HSD"
              width="1600"
              height="2136"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
          <div className="about-card__person">
            <div className="about-card__person-name">Ar. Himanshu Sharma</div>
            <div className="about-card__person-role">Principal Architect &amp; Founder</div>
          </div>
        </div>

        {/* Right: story, then services on one compact footer row */}
        <div className="about-card__body">
          <div className="about-card__text">
            <p className='text-md mb-2'><strong>Every project deserves its own response.</strong></p>
            {PARAGRAPHS.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div className="about-card__rule" aria-hidden="true" />

          <div className="about-card__foot">
            <h2 className="about-card__services-title">Our Services</h2>
            <ul className="about-card__services">
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SectionAboutStudio;
