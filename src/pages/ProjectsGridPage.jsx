import PageLayout from '@/components/PageLayout';
import Seo from '@/components/Seo';
import SectionPortfolioGrid from '@/components/sections/SectionPortfolioGrid';

/*
 * Dark end to end (masthead and grid both black) so the white header nav
 * stays legible over it; the sticky bar and mobile overlay follow suit.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const ProjectsGridPage = () => (
  <PageLayout theme={THEME} curtainClass="bg-dark-2">
    <Seo
      title="Projects"
      description="Explore Studio HSD's portfolio of architecture and interior design work — residential, commercial and cultural spaces."
    />
    <SectionPortfolioGrid />
  </PageLayout>
);

export default ProjectsGridPage;
