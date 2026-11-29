import PageLayout from '@/components/PageLayout';
import Seo, { SITE_URL } from '@/components/Seo';
import SectionAboutStudio from '@/components/sections/SectionAboutStudio';

/*
 * About page. A single minimal editorial section (portrait + story + services),
 * modelled on studioarid.com/about. Dark chrome so the white header nav stays
 * legible, matching the rest of the site.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const AboutPage = () => (
  <PageLayout theme={THEME} wrapperClass="about-page bg-dark-2 color-white" curtainClass="bg-dark-2">
    <Seo
      title="About"
      description="About Studio HSD — an architecture and interior design practice led by Ar. Himanshu Sharma, telling stories through space, light and material."
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Studio HSD',
        url: `${SITE_URL}/about`,
        mainEntity: {
          '@type': 'Person',
          name: 'Himanshu Sharma',
          honorificPrefix: 'Ar.',
          jobTitle: 'Principal Architect',
          worksFor: { '@id': `${SITE_URL}/#organization` },
        },
      }}
    />
    <SectionAboutStudio />
  </PageLayout>
);

export default AboutPage;
