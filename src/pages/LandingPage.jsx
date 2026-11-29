import PageLayout from '@/components/PageLayout';
import Seo from '@/components/Seo';
import SectionIntro from '@/components/sections/SectionIntro';
import SectionServices from '@/components/sections/SectionServices';
import SectionAbout from '@/components/sections/SectionAbout';
import SectionContent from '@/components/sections/SectionContent';
import SectionPortfolioSlider from '@/components/sections/SectionPortfolioSlider';
import SectionAwards from '@/components/sections/SectionAwards';
import SectionForm from '@/components/sections/SectionForm';
import SectionContacts from '@/components/sections/SectionContacts';

const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const LandingPage = () => (
  <PageLayout theme={THEME} wrapperClass="bg-dark color-white" curtainClass="bg-dark-2">
    <Seo
      description="Studio HSD is an architecture and interior design practice creating spaces that breathe with the life inside them. Led by Ar. Himanshu Sharma."
    />
    <SectionIntro />
    <SectionServices />
    <SectionAbout />

    <SectionContent
      className="section_pb-xsmall bg-dark text-center"
      subheading="Selected Projects"
    // heading="We identify the essential around new visual perspectives."
    />
    <SectionPortfolioSlider />

    {/* <SectionContent
      className="section_pt section_pb-xsmall bg-dark color-white text-center"
      subheading="Award winning agency"
      heading="Honors & Mentions"
    /> */}
    {/* <SectionAwards /> */}

    <SectionForm />
    <SectionContacts />
  </PageLayout>
);

export default LandingPage;
