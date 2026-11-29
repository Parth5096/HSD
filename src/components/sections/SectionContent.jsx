/* Centered subheading + heading block, reused between the two text sections. */
const SectionContent = ({ subheading, heading, className = '' }) => (
  <section className={`section section-content ${className}`} data-os-animation="data-os-animation">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-9 section-content__header text-center">
          <span className="section-content__rule" aria-hidden="true" />
          <div
            className="section-content__subheading subheading split-text"
            data-split-text-type="lines"
            data-split-text-set="lines"
          >
            {subheading}
          </div>
          <h2
            className="section-content__heading split-text"
            data-split-text-type="lines"
            data-split-text-set="lines"
          >
            {heading}
          </h2>
        </div>
      </div>
    </div>
  </section>
);

export default SectionContent;
