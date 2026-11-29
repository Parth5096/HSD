import PageLayout from '@/components/PageLayout';
import Seo, { SITE_URL } from '@/components/Seo';
import SectionContactMasthead from '@/components/sections/SectionContactMasthead';
import SectionContactMain from '@/components/sections/SectionContactMain';

/*
 * Contact page: dark masthead → a single two-column card holding the contact
 * details (with an animated blueprint motif) and the message form. The card is
 * self-contained here so the desktop layout stays balanced; the landing page
 * keeps its own SectionForm/SectionContacts. No map (per request).
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const ContactPage = () => (
  <PageLayout theme={THEME} wrapperClass="contact-page bg-dark-2 color-white" curtainClass="bg-dark-2">
    <Seo
      title="Contact"
      description="Get in touch with Studio HSD to discuss your architecture or interior design project. We reply within 24 hours."
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Studio HSD',
        url: `${SITE_URL}/contact`,
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      }}
    />
    <SectionContactMasthead />
    <SectionContactMain />
  </PageLayout>
);

export default ContactPage;
