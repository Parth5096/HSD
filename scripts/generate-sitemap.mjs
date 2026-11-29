/*
 * Writes dist/sitemap.xml after `vite build`, so the sitemap always includes
 * every project and artwork detail page. Slugs come from Sanity when the env
 * vars are set (matching what the live site renders); the hardcoded data in
 * src/data is merged in as a fallback so the sitemap is never empty.
 *
 * public/sitemap.xml (the static-pages-only version) still exists as the dev
 * fallback; this script overwrites its copy in dist on every build.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(new URL('.', import.meta.url)));
const SITE_URL = 'https://studiohsd.in';

// --- env: Netlify CI provides real env vars; locally, read .env ourselves ---
const env = { ...process.env };
const envFile = path.join(root, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !(m[1] in env)) env[m[1]] = m[2];
  }
}

const projectId = env.VITE_SANITY_PROJECT_ID;
const dataset = env.VITE_SANITY_DATASET || 'production';

const querySanity = async (groq) => {
  if (!projectId) return null;
  const url = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(groq)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.warn(`[sitemap] Sanity query failed (${err.message}); using local data only.`);
    return null;
  }
};

// Local fallback slugs, imported straight from the site's data modules.
const { PROJECTS } = await import(path.join(root, 'src/data/projects.js'));
const { ARTWORKS } = await import(path.join(root, 'src/data/artworks.js'));

const liveProjects = await querySanity(
  '*[_type == "project" && !(_id in path("drafts.**"))].slug.current'
);
const liveArtworks = await querySanity(
  '*[_type == "artwork" && !(_id in path("drafts.**"))].slug.current'
);

// The site renders ONLY live Sanity docs once they load (they replace the local
// list, not merge with it), so the sitemap must mirror that: local slugs would
// be dead URLs whenever Sanity has content.
const pick = (live, local) => {
  const slugs = live?.filter(Boolean);
  return slugs?.length ? [...new Set(slugs)] : local.map((d) => d.slug);
};

const projectSlugs = pick(liveProjects, PROJECTS);
const artworkSlugs = pick(liveArtworks, ARTWORKS);

const lastmod = new Date().toISOString().slice(0, 10);

const entries = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/projects', priority: '0.9', changefreq: 'weekly' },
  ...projectSlugs.map((s) => ({ loc: `/projects/${s}`, priority: '0.8', changefreq: 'monthly' })),
  { loc: '/artworks', priority: '0.8', changefreq: 'weekly' },
  ...artworkSlugs.map((s) => ({ loc: `/artworks/${s}`, priority: '0.7', changefreq: 'monthly' })),
  { loc: '/about', priority: '0.8', changefreq: 'monthly' },
  { loc: '/awards', priority: '0.7', changefreq: 'monthly' },
  { loc: '/contact', priority: '0.7', changefreq: 'monthly' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `  <url><loc>${esc(SITE_URL + e.loc)}</loc><lastmod>${lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
  )
  .join('\n')}
</urlset>
`;

const out = path.join(root, 'dist/sitemap.xml');
writeFileSync(out, xml);
console.log(`[sitemap] wrote ${entries.length} URLs to ${out} (${projectSlugs.length} projects, ${artworkSlugs.length} artworks, sanity: ${liveProjects ? 'live' : 'local fallback'})`);
