/*
 * Additive seeder, run with the logged-in Sanity CLI (no token file needed):
 *
 *   cd studio && npx sanity exec seed-content.mjs --with-user-token
 *
 * - Replaces artworks + awards (those doc types) with the local test data.
 * - PATCHES existing projects (matched by slug) with the detail fields
 *   (intro, lead, facts, overview, gallery) — it does NOT delete projects or
 *   touch the homepage carousel, so existing content and images are preserved.
 */
import sanityCli from 'sanity/cli';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { PROJECT_DETAILS } from '../src/data/projects.js';
import { ARTWORKS } from '../src/data/artworks.js';
import { AWARDS } from '../src/data/awards.js';

const getCliClient = sanityCli.getCliClient || sanityCli.default?.getCliClient;
const client = getCliClient({ apiVersion: '2024-01-01' });

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const toFile = (webPath) => resolve(root, `public${webPath}`);
const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const uploadCache = new Map();
const uploadImage = async (filePath) => {
  if (uploadCache.has(filePath)) return uploadCache.get(filePath);
  const buffer = readFileSync(filePath);
  const asset = await client.assets.upload('image', buffer, { filename: filePath.split('/').pop() });
  const ref = { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
  uploadCache.set(filePath, ref);
  return ref;
};

const run = async () => {
  console.log('Clearing artworks and awards…');
  await client.delete({ query: '*[_type == "artwork" || _type == "award"]' });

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

  console.log('Patching projects with detail fields…');
  const projects = await client.fetch(
    '*[_type == "project" && !(_id in path("drafts.**"))]{ _id, title }',
  );
  for (const p of projects) {
    const detail = PROJECT_DETAILS[slugify(p.title)];
    if (!detail) {
      console.log(`  – ${p.title} (no local detail, skipped)`);
      continue;
    }
    const gallery = [];
    for (let g = 0; g < (detail.gallery || []).length; g++) {
      const item = detail.gallery[g];
      gallery.push({ _key: `img-${g}`, image: await uploadImage(toFile(item.src)), caption: item.caption || '' });
    }
    await client
      .patch(p._id)
      .set({
        intro: detail.intro || '',
        lead: detail.lead || '',
        facts: (detail.facts || []).map((f, idx) => ({ _key: `fact-${idx}`, label: f.label, value: f.value })),
        overview: detail.overview || [],
        gallery,
      })
      .commit();
    console.log(`  ✓ ${p.title} (${gallery.length} gallery image${gallery.length === 1 ? '' : 's'})`);
  }

  console.log('\nDone.');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
