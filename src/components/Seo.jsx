import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/*
 * Per-page SEO for the SPA. Sets <title>, meta description, canonical URL and
 * Open Graph / Twitter tags on route change (there is no server render, so this
 * runs client-side; Google renders JS, and the static index.html carries sane
 * defaults for crawlers that don't). Renders nothing.
 */
export const SITE_NAME = 'Studio HSD';
export const SITE_URL = 'https://studiohsd.in';
const DEFAULT_IMAGE = `${SITE_URL}/icon-512.png`;
const DEFAULT_TITLE = `${SITE_NAME} — Architecture & Interior Design Studio`;

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

export const absolute = (src) => {
  if (!src) return DEFAULT_IMAGE;
  if (/^https?:\/\//.test(src)) return src;
  return `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
};

/*
 * Per-page structured data lives in one managed <script> tag so route changes
 * replace (never accumulate) it. The static schemas in index.html are separate
 * and untouched.
 */
const JSONLD_ID = 'seo-jsonld';
const upsertJsonLd = (data) => {
  let el = document.getElementById(JSONLD_ID);
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = JSONLD_ID;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
};

/** BreadcrumbList helper for detail pages. `crumbs` = [[label, path], ...]. */
export const breadcrumbs = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

const Seo = ({ title, description, image, type = 'website', robots, jsonLd }) => {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const url = `${SITE_URL}${pathname}`;
  const img = absolute(image);

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots || 'index, follow');
    upsertLink('canonical', url);

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', img);
    upsertMeta('property', 'og:image:alt', title || SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_IN');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', img);

    upsertJsonLd(jsonLd);
  }, [fullTitle, description, url, img, type, robots, jsonLd]);

  return null;
};

export default Seo;
