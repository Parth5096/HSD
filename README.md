# Cassio — React + Vite

A React/Vite port of two pages from the Cassio HTML template, with the original
design preserved and Montserrat swapped in as the site font.

| Route       | Original file           |
| ----------- | ----------------------- |
| `/`         | `landing-page-1.html`   |
| `/projects` | `projects-grid-3.html`  |

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Layout

```
public/assets/
  css/    vendor.css, main.css   (copied verbatim from the template)
  css/    fonts.css              (Montserrat override)
  css/    custom.css             (image logo + hero carousel)
  fonts/  icon webfonts (FontAwesome, Linearicons)
  img/    project + section imagery, 01–05.jpeg (hero), logo/logo.png
src/
  components/   Header, HeaderMenu, Footer, Preloader, MenuOverlay,
                HeroCarousel, VectorLetters, PageLayout
  components/ui/    Logo, Social, Counter, LazyImage, FigurePortfolio
  components/sections/   one component per page section
  data/         menu.js, projects.js, site.js
  lib/          splitText.js, animations.js, useSectionAnimations.js,
                useParallax.js, useLazyImages.js
```

## Header

Navigation follows `landing-page-2.html`: a flat inline `.menu` on desktop
(Projects, Artworks, Awards, About Us, Contact — no dropdowns), collapsing to
the burger + fullscreen overlay below `lg`. Each item gets the theme's accent
underline on hover, which main.css applies to
`.menu > li:not(.menu-item-has-children) a`.

Edit `src/data/menu.js` to change items. Entries with `to: null` have no page
yet and render as inert links.

## Hero carousel

`SectionIntro` renders `HeroCarousel` in place of the template's single parallax
background: five cross-faded slides on a 6s autoplay, each with a slow Ken Burns
drift that alternates direction. Navigation is a row of clickable dashes in the
bottom-right, where the active dash doubles as an autoplay progress bar. The
strip recenters on mobile.

The hero overlay is lightened to `opacity: .42` (the template ships `.8` on
`.overlay_dark`, tuned for its own dim hero photo) so these brighter renders
read clearly. A left-weighted gradient scrim on `.hero-carousel:after` keeps the
heading legible without flattening the image. Both are scoped to `.section-intro`
— every other section keeps the original overlay.

Two layout constraints are worth knowing before editing `custom.css`:

- `.hero-carousel` **must** keep `z-index: 0`. Swiper's fade effect writes an
  inline `z-index: 1` onto the active slide; without a stacking context on the
  carousel, that slide escapes into `.section-masthead__background` and paints
  over the dark `.section-masthead__overlay`, blowing out the hero contrast.
- The controls clear the services section, which overlaps the hero via
  `section_minus-mt-large` (a fluid 100px → 300px). `--hero-overlap` mirrors that
  curve so they never slide under the panel.

`data-art-parallax` is intentionally absent from the hero: it would fight the
masthead's `scale 1.1 → 1` reveal, and the Ken Burns drift already supplies the
motion.

## Design fidelity

`vendor.css` and `main.css` are byte-for-byte copies of the template's
stylesheets. All markup keeps the original class names, so the CSS applies
unchanged. Typography is the one intentional change: the theme routes every font
through two CSS variables, and `public/assets/css/fonts.css` points both at
Montserrat.

```css
:root {
  --font-primary: "Montserrat", sans-serif;   /* was Roboto */
  --font-secondary: "Montserrat", sans-serif; /* was Playfair Display */
}
```

## Libraries

The template shipped one 509KB `vendor.js` (jQuery, GSAP + SplitText, Barba,
Swiper 4, Isotope). This port uses npm packages instead:

- **gsap** + ScrollTrigger — scroll reveals, parallax, counters, menu transitions
- **swiper@6** — the projects slider. Pinned to v6 because it is the last major
  version that still uses the `.swiper-container` class names `vendor.css` styles.
- **isotope-layout** + **imagesloaded** — the filterable projects grid
- **react-router-dom** — replaces Barba's AJAX page transitions

Dropped: jQuery (unused once the above are componentised) and GSAP's commercial
SplitText plugin, reimplemented in `src/lib/splitText.js`.

## Animations

The theme's `components.js` is obfuscated, so its animation timelines were
recovered by inlining the string table, then ported one-for-one. Durations,
staggers, eases and timeline offsets are the original values.

`src/lib/animations.js` holds the primitives, named after what the theme did
with them:

| Primitive | Behaviour |
| --- | --- |
| `setCharsInitial` | Parks characters offset by 50px. Left-aligned text enters from the right, right-aligned from the left, centred text splits at its middle and converges. |
| `setLinesInitial` | Parks lines at `y: 100%`, hidden. |
| `textIn` / `textOut` | Per-character stagger, origin taken from `text-align` (`start` / `center` / `end`). |
| `linesIn` / `linesOut` | Per-line stagger. |
| `headlineIn` | Scales the thin accent rule out from its text-align edge. |

`src/lib/useSectionAnimations.js` splits every `.split-text`, applies the
initial hidden states from `data-split-text-set`, and binds each section to a
ScrollTrigger at `start: 'top 85%', once: true` — the equivalent of the theme's
ScrollMagic `triggerHook: 0.85, reverse: false`.

Ported: the preloader curtain sweep, masthead reveal (background scale 1.1 → 1,
curtain wipe, character stagger), the services panel wipe, section headings,
award rows, count-ups, the portfolio card hover (curtain skews up at -5°, image
lifts 40px, category/heading/arrow stagger in), and the overlay menu — ornament
curtain slide, logo/social fade-out, per-line entry, per-character submenu
drill-down, and the decorative letter ring.

Two effects depended on paid GSAP plugins and were substituted:

- **MorphSVG** morphed a single path between the 36 letter glyphs on menu hover.
  Replaced with a cross-fade plus a slight scale.
- **DrawSVG** traced circles on some buttons. Not used by either ported page.

## Notes

- The Google Map section was removed from the landing page, as requested.
- Project detail pages (`project-1..6`) and the other template pages were not in
  scope. Portfolio cards and their menu entries render as inert links; give them
  a route and swap in `<Link>` to enable.
- `bg-5-thumb.jpg` / `bg-6-thumb.jpg` were absent from the template (they were
  lazy-loaded and never fetched when the page was saved). They are regenerated as
  960×960 centre crops of the corresponding full-size images.
