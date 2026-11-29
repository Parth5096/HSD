import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

/*
 * Sanity client + content fetchers.
 *
 * The site works with or without Sanity: if the env vars are missing (e.g.
 * before the CMS is set up, or in a fork), `client` is null and every fetcher
 * returns null, so callers fall back to the hardcoded data in `src/data`.
 *
 * Configure by setting VITE_SANITY_PROJECT_ID (and optionally VITE_SANITY_DATASET)
 * in `.env` locally and in the Netlify build environment. See SANITY_SETUP.md.
 */
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';

export const isSanityConfigured = Boolean(projectId);

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      // Read live (not from apicdn): dashboard changes appear immediately.
      // The CDN cache could serve a stale response for up to ~60s after a
      // publish, which made edits lag on the hosted site.
      useCdn: false,
    })
  : null;

const builder = client ? imageUrlBuilder(client) : null;

/** Build a CDN image URL from a Sanity image reference. Null-safe. */
export const urlFor = (source) => (builder ? builder.image(source) : null);

/*
 * The Isotope filter class must be a valid CSS class token, so the free-text
 * category ("House Interior") is slugified into a filter ("house-interior").
 * Filter tabs and each card's filter class both derive from this, so adding a
 * new category in the dashboard is enough — no code change needed.
 */
const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/*
 * Project cards and the project detail grid lay images out Pinterest-style:
 * uniform column widths, but every tile keeps its own image's proportions, so a
 * portrait render is shown whole rather than cropped into a landscape frame.
 * Each image therefore gets two URLs — `tile`, sized for the layout, and `src`,
 * the larger original the lightbox opens — plus the `ratio` (width / height)
 * the layout sizes the tile from.
 *
 * Only genuinely unusable proportions are clamped: a panorama strip or a
 * full-page screenshot would otherwise flatten or tower over its column. Those
 * are the one case that still gets cropped, from the hotspot set in the
 * dashboard.
 */
const MIN_RATIO = 0.5; // 1:2 — taller than this is clamped
const MAX_RATIO = 2.5; // 5:2 — wider than this is clamped

/*
 * The image's effective aspect ratio. `metadata.dimensions` describes the
 * original asset, so a crop rectangle set in the Studio is applied on top of it;
 * the fractions are absent when nobody has cropped, which is the normal case.
 * Square is the fallback for an image whose metadata wasn't fetched.
 */
const ratioOf = (image) => {
  const d = image?.asset?.metadata?.dimensions;
  if (!d?.width || !d?.height) return 1;
  const c = image.crop;
  const w = d.width * (1 - (c?.left || 0) - (c?.right || 0));
  const h = d.height * (1 - (c?.top || 0) - (c?.bottom || 0));
  return w > 0 && h > 0 ? w / h : 1;
};

/*
 * A tile at the image's own proportions, plus the ratio the layout needs. The
 * CDN is only asked for a height when the ratio had to be clamped, so the
 * ordinary case is a plain resize that loses no pixels.
 */
const naturalTile = (image, width) => {
  const natural = ratioOf(image);
  const ratio = Math.min(MAX_RATIO, Math.max(MIN_RATIO, natural));
  const base = urlFor(image).width(width).auto('format').quality(80);
  const sized = ratio === natural ? base : base.height(Math.round(width / ratio)).fit('crop');
  return { url: sized.url(), ratio };
};

/* Artworks keep their fixed portrait tile — see mapArtwork. */
const TILE_PORTRAIT = { width: 900, height: 1200 }; // 3:4

const tileUrl = (image, tile) =>
  urlFor(image).width(tile.width).height(tile.height).fit('crop').auto('format').quality(80).url();

/*
 * Gallery items: the tile shown in the grid, plus the full original. Passing a
 * `tile` crops every image to that one shape (artworks); omitting it keeps each
 * image's own proportions (projects).
 */
const mapGallery = (gallery, tile) =>
  Array.isArray(gallery)
    ? gallery
        .filter((g) => g && g.image)
        .map((g) => {
          const natural = tile ? null : naturalTile(g.image, 1400);
          return {
            tile: natural ? natural.url : tileUrl(g.image, tile),
            ratio: natural ? natural.ratio : tile.width / tile.height,
            src: urlFor(g.image).width(1600).auto('format').quality(80).url(),
            caption: g.caption || '',
          };
        })
    : [];

/*
 * Map a Sanity `project` document to the shape the UI expects. The card fields
 * ({ slug, title, category, filter, thumb, thumbRatio, thumbVertical }) drive the
 * grid and slider; the detail fields ({ hero, intro, facts, lead, overview, gallery })
 * drive the detail page and mirror the local PROJECT_DETAILS shape, so the
 * detail page consumes either interchangeably. Crops are generated on the fly
 * from the uploaded images via the CDN, honoring the editor's hotspot.
 */
const mapProject = (doc) => {
  // The card and the detail-page tile are the same image at two sizes, each
  // kept at its own proportions — see naturalTile.
  const card = doc.image ? naturalTile(doc.image, 1000) : null;
  const heroTile = doc.image ? naturalTile(doc.image, 1400) : null;

  return {
    slug: doc.slug || doc._id,
    title: doc.title || '',
    category: doc.category || '',
    filter: doc.category ? slugify(doc.category) : '',
    thumb: card ? card.url : '',
    thumbRatio: card ? card.ratio : 1,
    thumbVertical: doc.image
      ? urlFor(doc.image).width(1200).height(1800).fit('crop').auto('format').quality(80).url()
      : '',
    // Detail-page fields. The main image doubles as the first grid tile; the
    // gallery (image + caption per item) feeds the rest of the grid and the
    // lightbox.
    hero: doc.image ? urlFor(doc.image).width(1920).auto('format').quality(80).url() : '',
    heroTile: heroTile ? heroTile.url : '',
    heroRatio: heroTile ? heroTile.ratio : 1,
    intro: doc.intro || '',
    lead: doc.lead || '',
    facts: Array.isArray(doc.facts)
      ? doc.facts.filter((f) => f && f.value).map((f) => ({ label: f.label || '', value: f.value }))
      : [],
    overview: Array.isArray(doc.overview) ? doc.overview.filter(Boolean) : [],
    gallery: mapGallery(doc.gallery),
  };
};

/**
 * Fetch published projects, ordered by title.
 * Returns null if Sanity is not configured or the request fails.
 */
export const fetchProjects = async () => {
  if (!client) return null;
  try {
    const docs = await client.fetch(
      `*[_type == "project" && !(_id in path("drafts.**"))] | order(title asc){
        _id,
        title,
        "slug": slug.current,
        category,
        image{ ..., asset->{ _id, metadata { dimensions } } },
        intro,
        lead,
        facts,
        overview,
        "gallery": gallery[]{ caption, image{ ..., asset->{ _id, metadata { dimensions } } } }
      }`
    );
    return Array.isArray(docs) ? docs.map(mapProject) : null;
  } catch (err) {
    // Network/CORS/config issue — fall back to local data rather than blanking
    // the page.
    console.warn('[sanity] fetchProjects failed, using local data:', err.message);
    return null;
  }
};

/*
 * Map a Sanity `artwork` document to the shape the gallery + detail page expect.
 * The card fields ({ slug, title, medium, image }) drive the gallery grid; the
 * detail fields ({ hero, intro, lead, overview, gallery }) drive the detail page
 * and mirror the project detail shape (minus `facts`), so the same layout renders
 * for either. The tall portrait crop and hero are generated on the fly from the
 * single uploaded image, honoring the editor's hotspot.
 */
const mapArtwork = (doc) => ({
  slug: doc.slug || doc._id,
  title: doc.title || '',
  medium: doc.medium || '',
  image: doc.image
    ? urlFor(doc.image).width(1200).height(1800).fit('crop').auto('format').quality(80).url()
    : '',
  // Detail-page fields. The main image doubles as the hero band.
  hero: doc.image ? urlFor(doc.image).width(1920).auto('format').quality(80).url() : '',
  heroTile: doc.image ? tileUrl(doc.image, TILE_PORTRAIT) : '',
  intro: doc.intro || '',
  description: doc.description || '',
  lead: doc.lead || '',
  overview: Array.isArray(doc.overview) ? doc.overview.filter(Boolean) : [],
  gallery: mapGallery(doc.gallery, TILE_PORTRAIT),
});

/**
 * Fetch published artworks, ordered by title.
 * Returns null if Sanity is not configured or the request fails.
 */
export const fetchArtworks = async () => {
  if (!client) return null;
  try {
    const docs = await client.fetch(
      `*[_type == "artwork" && !(_id in path("drafts.**"))] | order(title asc){
        _id,
        title,
        "slug": slug.current,
        medium,
        image,
        intro,
        description,
        lead,
        overview,
        "gallery": gallery[]{ caption, image }
      }`
    );
    return Array.isArray(docs) ? docs.map(mapArtwork) : null;
  } catch (err) {
    // Network/CORS/config issue — fall back to local data rather than blanking
    // the page.
    console.warn('[sanity] fetchArtworks failed, using local data:', err.message);
    return null;
  }
};

/**
 * Fetch hero carousel slide image URLs, ordered by creation time.
 * Returns null if Sanity is not configured or the request fails.
 */
export const fetchHeroSlides = async () => {
  if (!client) return null;
  try {
    const docs = await client.fetch(
      `*[_type == "heroSlide" && !(_id in path("drafts.**"))] | order(_createdAt asc){ image }`
    );
    if (!Array.isArray(docs)) return null;
    return docs
      .filter((d) => d.image)
      .map((d) => urlFor(d.image).width(1920).height(1280).fit('crop').auto('format').quality(80).url());
  } catch (err) {
    console.warn('[sanity] fetchHeroSlides failed, using local data:', err.message);
    return null;
  }
};

/* Digits-only tel: link from a display number ("+91 820 921 0377"). */
const telHref = (phone) => `tel:+${phone.replace(/\D/g, '')}`;

/*
 * Map the `siteSettings` document into the shapes the components already
 * consume (see src/data/site.js). Any group the editor left empty comes back
 * null so the caller can keep its built-in value for just that group.
 */
const mapSiteSettings = (doc) => {
  const social = [
    doc.instagram && { icon: 'fa-instagram', label: 'Instagram', href: doc.instagram },
    doc.linkedin && { icon: 'fa-linkedin', label: 'LinkedIn', href: doc.linkedin },
  ].filter(Boolean);

  const wa = (doc.whatsappNumber || '').replace(/\D/g, '');
  const waText = doc.whatsappMessage ? `?text=${encodeURIComponent(doc.whatsappMessage)}` : '';

  const contacts = [
    doc.phone && {
      icon: 'phone',
      label: 'Call us',
      items: [{ text: doc.phone, href: telHref(doc.phone) }],
    },
    doc.email && {
      icon: 'mail',
      label: 'Enquiries',
      items: [{ text: doc.email, href: `mailto:${doc.email}` }],
    },
    doc.careersEmail && {
      icon: 'work',
      label: 'Careers',
      items: [{ text: doc.careersEmail, href: `mailto:${doc.careersEmail}` }],
    },
  ].filter(Boolean);

  const featured = Array.isArray(doc.featuredProjects)
    ? doc.featuredProjects.filter(Boolean)
    : [];

  return {
    social: social.length ? social : null,
    // Slugs of the projects picked for the homepage slider, in dashboard order.
    featured: featured.length ? featured : null,
    whatsapp: wa
      ? { href: `https://wa.me/${wa}${waText}`, label: 'Chat with us on WhatsApp' }
      : null,
    email: doc.email || '',
    phone: doc.phone || '',
    contacts: contacts.length ? contacts : null,
  };
};

/*
 * Fetch the single site-settings document. Cached in a module-level promise so
 * the several components that need it (menu, footer, contact section, WhatsApp
 * button) share one request.
 */
let settingsRequest;

export const fetchSiteSettings = () => {
  if (!client) return Promise.resolve(null);
  if (!settingsRequest) {
    settingsRequest = client
      .fetch(
        `*[_type == "siteSettings" && !(_id in path("drafts.**"))][0]{
          phone,
          email,
          careersEmail,
          whatsappNumber,
          whatsappMessage,
          "featuredProjects": featuredProjects[]->slug.current,
          instagram,
          linkedin
        }`
      )
      .then((doc) => (doc ? mapSiteSettings(doc) : null))
      .catch((err) => {
        console.warn('[sanity] fetchSiteSettings failed, using local data:', err.message);
        return null;
      });
  }
  return settingsRequest;
};

/*
 * Map a Sanity `award` document to the shape the Awards page expects
 * ({ year, title, org, image }). The image is cropped to the card's 4:3
 * window on the fly, honoring the editor's hotspot.
 */
const mapAward = (doc) => ({
  year: doc.year || '',
  title: doc.title || '',
  org: doc.org || '',
  image: doc.image
    ? urlFor(doc.image).width(960).height(720).fit('crop').auto('format').quality(80).url()
    : '',
});

/**
 * Fetch published awards, ordered by year (newest first).
 * Returns null if Sanity is not configured or the request fails.
 */
export const fetchAwards = async () => {
  if (!client) return null;
  try {
    const docs = await client.fetch(
      `*[_type == "award" && !(_id in path("drafts.**"))] | order(year desc){
        _id,
        title,
        org,
        year,
        image
      }`
    );
    return Array.isArray(docs) ? docs.map(mapAward) : null;
  } catch (err) {
    console.warn('[sanity] fetchAwards failed, using local data:', err.message);
    return null;
  }
};
