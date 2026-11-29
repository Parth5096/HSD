import { useState } from 'react';

const MESSAGES = {
  success: 'Thanks for your message! We will reply you as soon as possible.',
  error: 'Something went wrong :( Please call us directly on +91 820 921 0377',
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
 * Landing-page contact form. Submissions are sent to Netlify Forms — see
 * the hidden static <form> in index.html that registers the "contact" form
 * with Netlify's build-time parser.
 */
const SectionForm = () => {
  const [values, setValues] = useState({ visitor_name: '', visitor_phone: '', visitor_msg: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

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
    <div className="bg-dark-2">
      <section className="section section-form text-center section_pb-small section-offset_top">
        <div className="container border-radius section-offset__content bg-dark-3">
          <div className="row justify-content-center">
            <div className="col-sm-10">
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
                  <p className="form-contact__sub">
                    Tell us about your project & we'll schedule a consultation call to understand your requirements.
                  </p>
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
    </div>
  );
};

export default SectionForm;
