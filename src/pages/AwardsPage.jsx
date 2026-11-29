import PageLayout from '@/components/PageLayout';
import Seo from '@/components/Seo';
import SectionAwardsGallery from '@/components/sections/SectionAwardsGallery';

/*
 * Awards page: a dark masthead + an image-forward card grid of honours and
 * press. Dark chrome so the white header nav stays legible, matching the rest
 * of the site.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const AwardsPage = () => (
  <PageLayout theme={THEME} wrapperClass="awards-page bg-dark-2 color-white" curtainClass="bg-dark-2">
    <Seo
      title="Awards"
      description="Honours, awards and press recognising the architecture and interior design work of Studio HSD."
    />
    <SectionAwardsGallery />
  </PageLayout>
);

export default AwardsPage;
