import { useRef } from 'react';
import Header from './Header';
import Footer from './Footer';
import Preloader from './Preloader';
import WhatsAppButton from './ui/WhatsAppButton';
import { useSectionAnimations } from '@/lib/useSectionAnimations';
import { useParallax } from '@/lib/useParallax';
import { useLazyImages } from '@/lib/useLazyImages';

/*
 * Wraps a page in the theme's chrome and runs the scroll-driven behaviours over
 * its content: reveal-on-scroll (+ text splitting), parallax, and lazy images.
 */
const PageLayout = ({ theme = {}, wrapperClass = '', curtainClass = 'bg-white', children }) => {
  const contentRef = useRef(null);

  useSectionAnimations(contentRef);
  useParallax(contentRef);
  useLazyImages(contentRef);

  return (
    <>
      <Preloader curtain={theme.preloaderCurtain || 'bg-dark'} />
      <Header theme={theme} />

      <div className={`page-wrapper ${wrapperClass}`}>
        <main className="page-wrapper__content" ref={contentRef}>
          {children}
        </main>
        <Footer />
      </div>

      <WhatsAppButton />

      <div className={`transition-curtain ${curtainClass}`} />
    </>
  );
};

export default PageLayout;
