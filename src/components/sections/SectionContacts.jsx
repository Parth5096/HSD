import { useSiteSettings } from '@/lib/useContent';

const SectionContacts = () => {
  const { contacts } = useSiteSettings();

  return (
    <section className="section section-contacts bg-dark-2 color-white section_pb">
      <div className="container">
        <div className="row justify-content-center">
          {contacts.map(({ icon, label, items }) => (
            <div className="col-lg-3" key={icon}>
              <div className="figure-contact">
                <div className="figure-contact__icon material-icons">{icon}</div>
                {label && <div className="figure-contact__label">{label}</div>}
                {items.map((item) =>
                  typeof item === 'string' ? (
                    <div className="figure-contact__item" key={item}>
                      {item}
                    </div>
                  ) : (
                    <div className="figure-contact__item" key={item.text}>
                      <a href={item.href}>{item.text}</a>
                    </div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionContacts;
