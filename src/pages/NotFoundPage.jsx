import { Link } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import Seo from '@/components/Seo';

/*
 * Catch-all for unknown URLs. Netlify serves index.html with a 200 for every
 * path (SPA redirect), so a stray or mistyped URL would otherwise render a
 * blank page that search engines index as a soft 404. This page renders real
 * content and tells crawlers not to index it.
 */
const THEME = {
  colorWhite: true,
  stickyTheme: 'bg-dark-2',
  overlayBg: 'bg-dark-2 color-white',
  preloaderCurtain: 'bg-dark',
};

const NotFoundPage = () => (
  <PageLayout theme={THEME} wrapperClass="bg-dark color-white" curtainClass="bg-dark-2">
    <Seo
      title="Page Not Found"
      description="The page you are looking for does not exist."
      robots="noindex, nofollow"
    />
    <section className="section section_pt-large section_pb-large bg-dark color-white text-center">
      <div className="container">
        <h1 className="mb-small">404</h1>
        <p className="mb-small">The page you are looking for doesn&rsquo;t exist or has moved.</p>
        <Link to="/" className="button button_solid button_accent-primary-4">
          Back to home
        </Link>
      </div>
    </section>
  </PageLayout>
);

export default NotFoundPage;
