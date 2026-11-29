/*
 * One-time seed: pushes the site's local content (projects with full detail,
 * artworks, awards, and carousel slides) into Sanity so the dashboard starts
 * populated. Safe to re-run — it clears those doc types first, then recreates
 * them from the single source of truth in `src/data`.
 *
 * Usage (from the repo root):
 *   SANITY_PROJECT_ID=xxxx SANITY_WRITE_TOKEN=yyyy node scripts/seed-sanity.mjs
 *
 * Get a write token at https://www.sanity.io/manage -> your project -> API ->
 * Tokens -> "Add API token" (Editor permission). The token is only used here on
 * your machine; it is never shipped to the website.
 */
import { createClient } from '@sanity/client';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { PROJECTS, PROJECT_DETAILS } from '../src/data/projects.js';
import { ARTWORKS } from '../src/data/artworks.js';
import { AWARDS } from '../src/data/awards.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const projectId = process.env.SANITY_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
const dataset = process.env.SANITY_DATASET || 'production';

if (!projectId || !token) {
  console.error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN env vars first.');
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion: '2024-01-01', token, useCdn: false });

const HERO_SLIDES = [
  'public/assets/img/01.jpeg',
  'public/assets/img/02.jpeg',
  'public/assets/img/03.jpeg',
  'public/assets/img/04.jpeg',
  'public/assets/img/05.jpeg',
];

const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// The data modules use web paths ("/assets/..."); the files live under public/.
const toFile = (webPath) => resolve(root, `public${webPath}`);

// Cache uploads so an image reused across projects/artworks/awards is only
// pushed once.
const uploadCache = new Map();
const uploadImage = async (filePath) => {
  if (uploadCache.has(filePath)) return uploadCache.get(filePath);
  const buffer = readFileSync(filePath);
  const filename = filePath.split('/').pop();
  const asset = await client.assets.upload('image', buffer, { filename });
  const ref = { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
  uploadCache.set(filePath, ref);
  return ref;
};

const seedProjects = async () => {
  console.log('Seeding projects…');
  for (let i = 0; i < PROJECTS.length; i++) {
    const p = PROJECTS[i];
    const slug = slugify(p.title);
    const detail = PROJECT_DETAILS[slug] || {};
    // The full-res hero doubles as the project's main image (the card crops it).
    const image = await uploadImage(toFile(detail.hero || p.thumb));

    const gallery = [];
    for (let g = 0; g < (detail.gallery || []).length; g++) {
      const item = detail.gallery[g];
      gallery.push({
        _key: `img-${g}`,
        image: await uploadImage(toFile(item.src)),
        caption: item.caption || '',
      });
    }

    await client.create({
      _type: 'project',
      title: p.title,
      category: p.category,
      slug: { _type: 'slug', current: slug },
      order: (i + 1) * 10,
      image,
      intro: detail.intro || '',
      lead: detail.lead || '',
      facts: (detail.facts || []).map((f, idx) => ({ _key: `fact-${idx}`, label: f.label, value: f.value })),
      overview: detail.overview || [],
      gallery,
    });
    console.log(`  ✓ ${p.title} (${gallery.length} gallery image${gallery.length === 1 ? '' : 's'})`);
  }
};

const seedArtworks = async () => {
  console.log('Seeding artworks…');
  for (let i = 0; i < ARTWORKS.length; i++) {
    const a = ARTWORKS[i];
    const image = await uploadImage(toFile(a.image));
    await client.create({
      _type: 'artwork',
      title: a.title,
      medium: a.medium,
      slug: { _type: 'slug', current: slugify(a.title) },
      order: (i + 1) * 10,
      image,
    });
    console.log(`  ✓ ${a.title}`);
  }
};

const seedAwards = async () => {
  console.log('Seeding awards…');
  for (let i = 0; i < AWARDS.length; i++) {
    const a = AWARDS[i];
    const image = await uploadImage(toFile(a.image));
    await client.create({
      _type: 'award',
      title: a.title,
      org: a.org,
      year: a.year,
      order: (i + 1) * 10,
      image,
    });
    console.log(`  ✓ ${a.title}`);
  }
};

const seedHeroSlides = async () => {
  console.log('Seeding carousel slides…');
  for (let i = 0; i < HERO_SLIDES.length; i++) {
    const image = await uploadImage(resolve(root, HERO_SLIDES[i]));
    await client.create({
      _type: 'heroSlide',
      title: `Slide ${i + 1}`,
      order: (i + 1) * 10,
      image,
    });
    console.log(`  ✓ Slide ${i + 1}`);
  }
};

const run = async () => {
  console.log('Clearing existing projects, artworks, awards and slides…');
  await client.delete({
    query: '*[_type == "project" || _type == "artwork" || _type == "award" || _type == "heroSlide"]',
  });

  await seedProjects();
  await seedArtworks();
  await seedAwards();
  await seedHeroSlides();

  console.log('\nDone. Refresh the dashboard to see your content.');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
