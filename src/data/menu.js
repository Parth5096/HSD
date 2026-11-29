/*
 * Flat top-level navigation — no dropdowns. Rendered inline on desktop
 * (`.menu`) and inside the fullscreen overlay on mobile.
 *
 * `to` is the router path; entries with `null` have no page yet and render as
 * inert links. `letter` drives the decorative SVG glyph on overlay hover.
 */
export const MENU = [
  { label: 'Home', letter: 'H', to: '/' },
  { label: 'Projects', letter: 'P', to: '/projects' },
  { label: 'Artworks', letter: 'A', to: '/artworks' },
  { label: 'Awards', letter: 'A', to: '/awards' },
  { label: 'About Us', letter: 'A', to: '/about' },
  { label: 'Contact', letter: 'C', to: '/contact' },
];
