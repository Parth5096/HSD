import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/data/site';

/*
 * Each service deep-links to the projects grid. '*' opens Projects with "All"
 * selected; a `.class` filter becomes `?filter=class` (leading dot stripped),
 * which SectionPortfolioGrid reads to pre-select the matching tab.
 */
const serviceHref = (filter) =>
  !filter || filter === '*' ? '/projects' : `/projects?filter=${filter.replace(/^\./, '')}`;

/*
 * Names and diamonds alternate across the grid columns (name 1 -> col 1,
 * diamond -> col 2, name 2 -> col 3 ...), so the middle name sits in this
 * column. The overline is placed there too, which centres "Our Expertise"
 * over it. Ignored on mobile, where the strip falls back to a flex column.
 */
const middleNameColumn = Math.floor((SERVICES.length - 1) / 2) * 2 + 1;

const SectionServices = () => (
  <section
    className="section section-services section_minus-mt-large bg-dark-3 section_z-100"
    data-os-animation="data-os-animation"
  >
    <div className="container section-services__inner">
      <div
        className="section-services__content section-services__overline"
        style={{ gridColumn: middleNameColumn }}
      >
        <span className="section-services__rule" aria-hidden="true" />
        <span className="section-services__label">Our Expertise</span>
        <span className="section-services__rule" aria-hidden="true" />
      </div>
      <nav className="section-services__list" aria-label="Our services">
        {SERVICES.map(({ heading, filter }, i) => (
          <Fragment key={heading}>
            {i > 0 && (
              <span
                className="section-services__content section-services__diamond"
                aria-hidden="true"
              />
            )}
            <Link
              className="section-services__content section-services__name"
              to={serviceHref(filter)}
              aria-label={`View ${heading} projects`}
            >
              {heading}
            </Link>
          </Fragment>
        ))}
      </nav>
    </div>
    <div className="section-services__bg bg-dark-3" />
  </section>
);

export default SectionServices;
