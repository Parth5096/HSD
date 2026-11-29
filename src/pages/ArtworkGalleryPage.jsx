import PageLayout from '@/components/PageLayout';
import Seo from '@/components/Seo';
import SectionArtworkGrid from '@/components/sections/SectionArtworkGrid';

/*
 * The gallery is dark end-to-end (masthead and grid both bg-dark-2), so the white
 * header nav stays legible over it and the sticky bar follows suit.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  // Dark fullscreen mobile menu with white text, matching landing-page-1.
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const ArtworkGalleryPage = () => (
  <PageLayout theme={THEME} curtainClass="bg-dark-2">
    <Seo
      title="Artworks"
      description="A gallery of artworks and visual studies from Studio HSD."
    />
    <SectionArtworkGrid />
  </PageLayout>
);

export default ArtworkGalleryPage;
