/*
 * `filter` doubles as the Isotope filter class on the projects grid.
 * `thumb` is the square 960x960 crop (grid); `thumbVertical` is the 1200x1800
 * crop used by the landing page slider.
 * All, architeture, inteiror design, prododcut desing, landsacape
 */
export const PROJECTS = [
  {
    slug: 'project-1',
    title: 'Luxury Touch',
    category: 'Interior Design',
    filter: 'interior-design',
    thumb: '/assets/img/projects/bg-1-thumb.jpg',
    thumbVertical: '/assets/img/projects/bg-1-thumb_vertical.jpg',
  },
  {
    slug: 'project-2',
    title: 'Platinum Perfection',
    category: 'Interior Design',
    filter: 'interior-design',
    thumb: '/assets/img/projects/bg-2-thumb.jpg',
    thumbVertical: '/assets/img/projects/bg-2-thumb_vertical.jpg',
  },
  {
    slug: 'project-3',
    title: 'Royal King Suite',
    category: 'Architecture',
    filter: 'architecture',
    thumb: '/assets/img/projects/bg-3-thumb.jpg',
    thumbVertical: '/assets/img/projects/bg-3-thumb_vertical.jpg',
  },
  {
    slug: 'project-4',
    title: 'Elegant Apartment',
    category: 'Interior Design',
    filter: 'interior-design',
    thumb: '/assets/img/projects/bg-4-thumb.jpg',
    thumbVertical: '/assets/img/projects/bg-4-thumb_vertical.jpg',
  },
  {
    slug: 'project-5',
    title: 'European Style',
    category: 'Landscape',
    filter: 'landscape',
    thumb: '/assets/img/projects/bg-5-thumb.jpg',
    thumbVertical: '/assets/img/projects/bg-5-thumb_vertical.jpg',
  },
  {
    slug: 'project-6',
    title: 'Loft Apartment',
    category: 'Product Design',
    filter: 'product-design',
    thumb: '/assets/img/projects/bg-6-thumb.jpg',
    thumbVertical: '/assets/img/projects/bg-6-thumb_vertical.jpg',
  },
];

/*
 * Detail-page content, keyed by the slugified project title (which equals the
 * Sanity auto-slug, e.g. "Luxury Touch" -> "luxury-touch"). Kept separate from
 * the card array so the grid/slider data stays lean; the detail page merges the
 * two via `getProjectDetail`, which matches on the URL slug OR the slugified
 * title — so it connects whether the card came from Sanity or the local
 * fallback. Content is local (edited here); the gallery adapts to however many
 * images a project actually has (hero + its available extras).
 *
 * `hero` is the full-res background; `gallery` images become the full-width
 * bands and paired grids on the detail page.
 */
export const PROJECT_DETAILS = {
  'luxury-touch': {
    hero: '/assets/img/projects/bg-1.jpg',
    intro:
      'A calm, light-filled residence where warm materials and quiet detailing turn everyday living into something considered.',
    facts: [
      { label: 'Location', value: 'Mumbai, India' },
      { label: 'Area', value: '3,200 sq ft' },
      { label: 'Year', value: '2023' },
      { label: 'Type', value: 'Private Residence' },
    ],
    lead: 'Restraint, warmth and light — a home designed to feel effortless.',
    overview: [
      'The brief was a family home that felt generous without ever feeling grand. We opened the plan around a central living volume, then layered it with tactile stone, oak and brushed metal so every surface rewards a second glance.',
      'Daylight does the decorating. Deep reveals and soft sheers trace the sun across the day, while a restrained palette lets the family — and their art — supply the colour.',
    ],
    gallery: [{ src: '/assets/img/project1/img-1-2.jpg', caption: 'Living Space' }],
  },
  'platinum-perfection': {
    hero: '/assets/img/projects/bg-2.jpg',
    intro:
      'A refined city apartment finished in platinum tones, where every join, edge and reflection is resolved to the millimetre.',
    facts: [
      { label: 'Location', value: 'Bengaluru, India' },
      { label: 'Area', value: '2,800 sq ft' },
      { label: 'Year', value: '2023' },
      { label: 'Type', value: 'Apartment' },
    ],
    lead: 'Precision as a feeling — cool metals, deep tones, perfect lines.',
    overview: [
      'Platinum Perfection is an exercise in control. A monochrome shell of smoked glass and honed stone sets a still, luxurious mood, then a few gilded moments carry the eye through the space.',
      'Concealed storage and integrated lighting keep the architecture uninterrupted, so the apartment reads as one continuous, sculpted gesture.',
    ],
    gallery: [
      { src: '/assets/img/project2/img-2-2.jpg', caption: 'Reception' },
      { src: '/assets/img/project2/img-2-3.jpg', caption: 'Lounge' },
      { src: '/assets/img/project2/img-2-5.jpg', caption: 'Private Study' },
    ],
  },
  'royal-king-suite': {
    hero: '/assets/img/projects/bg-3.jpg',
    intro:
      'A palatial suite where classical proportion meets a modern architectural hand — grand, but never heavy.',
    facts: [
      { label: 'Location', value: 'Udaipur, India' },
      { label: 'Area', value: '6,500 sq ft' },
      { label: 'Year', value: '2022' },
      { label: 'Type', value: 'Villa' },
    ],
    lead: 'Architecture at the scale of ceremony, detailed for real life.',
    overview: [
      'Royal King Suite reworks a classical vocabulary — tall arches, deep cornices, symmetrical vistas — into a plan that still lives easily. Sightlines are drawn to frame the landscape beyond.',
      'Local stone and hand-finished plaster ground the grandeur, tying the architecture back to the region it rises from.',
    ],
    gallery: [
      { src: '/assets/img/project3/img-3-2.jpg', caption: 'Grand Hall' },
      { src: '/assets/img/project3/img-3-3.jpg', caption: 'Master Suite' },
    ],
  },
  'elegant-apartment': {
    hero: '/assets/img/projects/bg-4.jpg',
    intro:
      'A compact apartment made to feel expansive through proportion, light and a disciplined material palette.',
    facts: [
      { label: 'Location', value: 'Pune, India' },
      { label: 'Area', value: '1,950 sq ft' },
      { label: 'Year', value: '2024' },
      { label: 'Type', value: 'Apartment' },
    ],
    lead: 'Small footprint, generous feeling — space earned by good decisions.',
    overview: [
      'Every metre works twice here. Joinery folds storage into the walls, and a pale, continuous floor pulls the rooms into one another so the apartment never feels partitioned.',
      'Soft neutrals and a single warm timber run throughout, giving a modest plan an unmistakably elegant character.',
    ],
    gallery: [{ src: '/assets/img/project4/img-4-2.jpg', caption: 'Open Living' }],
  },
  'european-style': {
    hero: '/assets/img/projects/bg-5.jpg',
    intro:
      'A landscape composed like a room — terraces, water and planting arranged to slow you down and draw you through.',
    facts: [
      { label: 'Location', value: 'Lonavala, India' },
      { label: 'Area', value: '8,000 sq ft' },
      { label: 'Year', value: '2022' },
      { label: 'Type', value: 'Landscape' },
    ],
    lead: 'Outdoors, designed with the same care as any interior.',
    overview: [
      'European Style treats the garden as architecture. Clipped hedges and stone paths set a clear geometry, then loose planting is allowed to soften and blur its edges over the seasons.',
      'Water is the quiet centre — a still reflecting plane that doubles the sky and carries sound gently across the terraces.',
    ],
    gallery: [
      { src: '/assets/img/project5/img-5-2.jpg', caption: 'Terrace Garden' },
      { src: '/assets/img/project5/img-5-10.jpg', caption: 'Reflecting Pool' },
      { src: '/assets/img/project5/img-5-11.jpg', caption: 'Garden Path' },
    ],
  },
  'loft-apartment': {
    hero: '/assets/img/projects/bg-6.jpg',
    intro:
      'An open loft where raw structure and crafted furniture meet — industrial bones, softened for living.',
    facts: [
      { label: 'Location', value: 'New Delhi, India' },
      { label: 'Area', value: '1,600 sq ft' },
      { label: 'Year', value: '2024' },
      { label: 'Type', value: 'Loft' },
    ],
    lead: 'Honest materials, considered objects, room to breathe.',
    overview: [
      'The loft keeps its shell honest — exposed concrete, steel and brick — and answers it with warm, tactile furniture designed for the space. The contrast is the point.',
      'Zones are drawn with objects rather than walls, so the single volume flexes from work to gathering to rest without ever closing itself off.',
    ],
    gallery: [
      { src: '/assets/img/project6/img-6-2.jpg', caption: 'Main Volume' },
      { src: '/assets/img/project6/img-6-3.jpg', caption: 'Kitchen' },
      { src: '/assets/img/project6/img-6-4.jpg', caption: 'Work Corner' },
      { src: '/assets/img/project6/img-6-5.jpg', caption: 'Sleeping Zone' },
    ],
  },
};

const slugify = (s = '') =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/*
 * Resolve a card to its detail content, matching on the URL slug first and
 * falling back to the slugified title. This keeps authored content connected
 * even if a Sanity slug is later edited away from the auto-generated form.
 */
export const getProjectDetail = ({ slug, title } = {}) =>
  PROJECT_DETAILS[slug] || PROJECT_DETAILS[slugify(title)] || null;

export const PROJECT_FILTERS = [
  { label: 'All', value: '*' },
  { label: 'Architecture', value: '.architecture' },
  { label: 'Interior Design', value: '.interior-design' },
  { label: 'Product Design', value: '.product-design' },
  { label: 'Landscape', value: '.landscape' },
];
