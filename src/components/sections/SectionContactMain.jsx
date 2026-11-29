import { useState } from 'react';
import { useSiteSettings } from '@/lib/useContent';

const MESSAGES = {
  success: 'Thanks for your message! We will reply you as soon as possible.',
  error: 'Something went wrong :( Please call us directly on +91 820 921 0377',
};

/* Inline SVGs keep the contact rows crisp at any size and let us tint on hover
   without depending on the icon font used elsewhere in the theme. */
const ICONS = {
  phone: (
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" />
  ),
  mail: (
    <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 3.25V18h16V8.25l-8 5-8-5zM4.6 7l7.4 4.6L19.4 7z" />
  ),
  work: (
    <path d="M9 4h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3V6a2 2 0 0 1 2-2zm0 3h6V6H9v1z" />
  ),
};

const FloatInput = ({ label, error, labelClass = '', children }) => (
  <label className={`input-float${error ? ' input-float_error' : ''}`}>
    {children}
    <span className={`input-float__label${labelClass ? ` ${labelClass}` : ''}`}>{label}</span>
    <span className="form__error">{error}</span>
  </label>
);

/* Indian mobile numbers: 10 digits starting 6-9, optional +91 / 0 prefix. */
const INDIAN_PHONE = /^(?:\+?91[-\s]?|0)?[6-9]\d{9}$/;

/*
 * Contact page main block: a single elevated card split into an info panel
 * (contact details + an animated blueprint motif) and the message form.
 * Submissions are sent to Netlify Forms — see the hidden static <form> in
 * index.html that registers the "contact" form with Netlify's build-time parser.
 */
const SectionContactMain = () => {
  const [values, setValues] = useState({ visitor_name: '', visitor_phone: '', visitor_msg: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { contacts } = useSiteSettings();

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!values.visitor_name.trim()) next.visitor_name = 'Please enter your name';
    if (!INDIAN_PHONE.test(values.visitor_phone.replace(/\s/g, ''))) {
      next.visitor_phone = 'Please enter a valid 10-digit Indian number';
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        ...values,
      });
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(res.statusText);
      setStatus('success');
      setValues({ visitor_name: '', visitor_phone: '', visitor_msg: '' });
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section section-contact-main section-form bg-dark-2 color-white">
      <div className="container">
        <div className="contact-card">
          {/* --- info panel --- */}
          <aside className="contact-card__aside">
            <div className="contact-card__aside-inner">
              <span className="contact-card__eyebrow">Reach us</span>
              <h2 className="contact-card__title">Let&rsquo;s Begin your Design Journey.</h2>
              <p className="contact-card__lead">
                Tell us about your project & we'll schedule a consultation call to understand your requirements.
              </p>

              <ul className="contact-detail">
                {contacts.map(({ icon, label, items }) => (
                  <li className="contact-detail__row" key={icon}>
                    <span className="contact-detail__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        {ICONS[icon]}
                      </svg>
                    </span>
                    <span className="contact-detail__text">
                      <span className="contact-detail__label">{label}</span>
                      {items.map((item) =>
                        typeof item === 'string' ? (
                          <span className="contact-detail__value" key={item}>
                            {item}
                          </span>
                        ) : (
                          <a className="contact-detail__value" href={item.href} key={item.text}>
                            {item.text}
                          </a>
                        ),
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Decorative line-art building elevation that draws itself in. */}
            <svg
              className="contact-blueprint"
              viewBox="0 0 220 220"
              aria-hidden="true"
              focusable="false"
            >
              <g className="contact-blueprint__draw">
                <line x1="6" y1="200" x2="214" y2="200" />
                <path d="M26 200 V58 H72 V200" />
                <path d="M49 58 V42" />
                <path d="M84 200 V96 H128 V200" />
                <path d="M140 200 V124 H194 V200" />
              </g>
              <g className="contact-blueprint__win">
                <line x1="49" y1="58" x2="49" y2="200" />
                <line x1="26" y1="82" x2="72" y2="82" />
                <line x1="26" y1="106" x2="72" y2="106" />
                <line x1="26" y1="130" x2="72" y2="130" />
                <line x1="26" y1="154" x2="72" y2="154" />
                <line x1="26" y1="178" x2="72" y2="178" />
                <line x1="106" y1="96" x2="106" y2="200" />
                <line x1="84" y1="120" x2="128" y2="120" />
                <line x1="84" y1="144" x2="128" y2="144" />
                <line x1="84" y1="168" x2="128" y2="168" />
                <line x1="167" y1="124" x2="167" y2="200" />
                <line x1="140" y1="148" x2="194" y2="148" />
                <line x1="140" y1="172" x2="194" y2="172" />
              </g>
            </svg>
          </aside>

          {/* --- form panel --- */}
          <div className="contact-card__form">
            <form className="form form-contact" onSubmit={submit} noValidate>
              {/* Netlify spam-filter honeypot (hidden from real users). */}
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  Don't fill this out: <input name="bot-field" />
                </label>
              </p>

              <div className="form-contact__head">
                <span className="form-contact__eyebrow">Contact</span>
                <h3 className="form__heading">Get in Touch with Us!</h3>
              </div>

              <div className="row form__row">
                <div className="col-lg-6 form__col">
                  <FloatInput label="Your Name" error={errors.visitor_name}>
                    <input
                      className="input-float__input"
                      type="text"
                      name="visitor_name"
                      placeholder=" "
                      value={values.visitor_name}
                      onChange={update}
                    />
                  </FloatInput>
                </div>
                <div className="col-lg-6 form__col">
                  <FloatInput
                    label="Phone Number"
                    labelClass="input-float__label_phone"
                    error={errors.visitor_phone}
                  >
                    <span className="input-phone__prefix">+91</span>
                    <input
                      className="input-float__input input-phone__input"
                      type="tel"
                      name="visitor_phone"
                      placeholder=" "
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={15}
                      value={values.visitor_phone}
                      onChange={update}
                    />
                  </FloatInput>
                </div>
              </div>

              <div className="row form__row">
                <div className="col form__col">
                  <FloatInput label="Your Message">
                    <textarea
                      className="input-float__input input-float__input_textarea"
                      name="visitor_msg"
                      placeholder=" "
                      value={values.visitor_msg}
                      onChange={update}
                    />
                  </FloatInput>
                </div>
              </div>

              <div className="row form__row">
                <div className="col form__col form__col_submit">
                  <button
                    className="button button_solid button_accent-primary-4 button_fullwidth"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                </div>
              </div>

              {status && <p className={`form__${status}`}>{MESSAGES[status]}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionContactMain;
