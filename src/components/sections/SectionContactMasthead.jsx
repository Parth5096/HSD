/*
 * Compact dark masthead for the Contact page, matching the About/Artworks
 * masthead pattern. The form and contact details below carry the real content;
 * this just sets the page title and a one-line intro.
 */
const SectionContactMasthead = () => (
  <section className="section section-contact-masthead bg-dark-2 color-white text-center">
    <div className="container">
      <div className="contact-masthead">
        <div className="contact-masthead__eyebrow">Studio HSD</div>
        <h1 className="contact-masthead__title">Contact</h1>
        <p className="contact-masthead__sub">
          Have a project or a space in mind? We&rsquo;d love to hear from you.
        </p>
      </div>
    </div>
  </section>
);

export default SectionContactMasthead;
