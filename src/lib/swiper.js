import Swiper, { Autoplay, EffectFade, Navigation } from 'swiper';

/*
 * Modular Swiper build. 'swiper/bundle' ships every module (thumbs, zoom,
 * virtual, a11y, ...) and noticeably bloated the entry chunk; the site only
 * uses these three across HeroCarousel (autoplay + fade) and
 * SectionPortfolioSlider (navigation; `observer` support is part of core).
 */
Swiper.use([Autoplay, EffectFade, Navigation]);

export default Swiper;
