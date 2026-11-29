/*
 * Local fallback for the artwork gallery, used before Sanity content loads (or
 * if the CMS is unconfigured). Mirrors the shape `mapArtwork` returns in
 * sanity.js: { slug, title, medium, image }.
 *
 * `image` is the tall portrait crop used by the gallery's big cards. Reusing the
 * existing vertical project thumbnails keeps the page populated out of the box.
 */
export const ARTWORKS = [
  {
    slug: 'artwork-1',
    title: 'Gilded Silence',
    medium: 'Oil on Canvas',
    image: '/assets/img/projects/bg-1-thumb_vertical.jpg',
  },
  {
    slug: 'artwork-2',
    title: 'Marble Reverie',
    medium: 'Sculpture',
    image: '/assets/img/projects/bg-2-thumb_vertical.jpg',
  },
  {
    slug: 'artwork-3',
    title: 'Amber Horizon',
    medium: 'Acrylic',
    image: '/assets/img/projects/bg-3-thumb_vertical.jpg',
  },
  {
    slug: 'artwork-4',
    title: 'Quiet Geometry',
    medium: 'Mixed Media',
    image: '/assets/img/projects/bg-4-thumb_vertical.jpg',
  },
  {
    slug: 'artwork-5',
    title: 'Verdant Study',
    medium: 'Watercolour',
    image: '/assets/img/projects/bg-5-thumb_vertical.jpg',
  },
  {
    slug: 'artwork-6',
    title: 'Nocturne Series',
    medium: 'Digital',
    image: '/assets/img/projects/bg-6-thumb_vertical.jpg',
  },
];
