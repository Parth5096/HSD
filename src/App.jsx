import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LandingPage from './pages/LandingPage';

// Only the landing page ships in the entry bundle; every other page is a
// lazy-loaded chunk fetched on first navigation. Each page mounts its own
// curtain preloader, so a null Suspense fallback never shows as a blank flash.
const ProjectsGridPage = lazy(() => import('./pages/ProjectsGridPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ArtworkGalleryPage = lazy(() => import('./pages/ArtworkGalleryPage'));
const ArtworkDetailPage = lazy(() => import('./pages/ArtworkDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AwardsPage = lazy(() => import('./pages/AwardsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);
  return null;
};

const App = () => (
  <>
    <ScrollToTop />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/projects" element={<ProjectsGridPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/artworks" element={<ArtworkGalleryPage />} />
        <Route path="/artworks/:slug" element={<ArtworkDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/awards" element={<AwardsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  </>
);

export default App;
