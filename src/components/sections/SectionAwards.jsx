import { AWARDS } from '@/data/site';

const SectionAwards = () => (
  <section className="section section-awards section_pb bg-dark color-white">
    <div className="container">
      <div className="row">
        <div className="col">
          {AWARDS.map((award, i) => (
            <div className="section-awards__wrapper-item" key={`${award.year}-${i}`}>
              <div className="figure-award" data-os-animation="data-os-animation">
                <div className="row figure-award__content">
                  <div className="col-sm-6">
                    <div
                      className="figure-award__year split-text"
                      data-split-text-type="lines, words, chars"
                      data-split-text-set="chars"
                    >
                      {award.year}
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div
                      className="figure-award__items split-text"
                      data-split-text-type="lines"
                      data-split-text-set="lines"
                    >
                      {award.items.map((item, n) => (
                        <span key={item}>
                          {n > 0 && <br />}
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="figure-award__border-line" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default SectionAwards;
