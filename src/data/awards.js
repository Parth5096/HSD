/*
 * Awards & recognition cards. Image-forward, matching the reference architecture
 * award pages (onehabitatstudio.com/awards, studioarid.com/media): each card is
 * an image with a year badge, the award/feature title and the awarding body.
 *
 * Kept as local data (like AWARDS in site.js) — easy to move to Sanity later,
 * the way projects and artworks are. Images reuse existing studio imagery as
 * tasteful stand-ins until real award photos are supplied.
 */
export const AWARDS = [
  {
    year: '2025',
    title: 'Interior Agency of the Year',
    org: 'Design Excellence Awards',
    image: '/assets/img/projects/bg-1-thumb.jpg',
  },
  {
    year: '2025',
    title: 'Best Interior Design Solution',
    org: 'India Design Awards',
    image: '/assets/img/projects/bg-4-thumb.jpg',
  },
  {
    year: '2024',
    title: 'Best Industrial Object Design',
    org: 'Product Design Council',
    image: '/assets/img/projects/bg-6-thumb.jpg',
  },
  {
    year: '2024',
    title: 'Creative Landscape Composition',
    org: 'Outdoor & Landscape Forum',
    image: '/assets/img/projects/bg-5-thumb.jpg',
  },
  {
    year: '2024',
    title: 'Design Agency of the Year',
    org: 'Architects & Interiors India',
    image: '/assets/img/projects/bg-3-thumb.jpg',
  },
  {
    year: '2023',
    title: 'Multicultural Agency of the Year',
    org: 'Design Excellence Awards',
    image: '/assets/img/projects/bg-2-thumb.jpg',
  },
];
