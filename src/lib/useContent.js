import { useEffect, useState } from 'react';
import { PROJECTS, PROJECT_FILTERS } from '@/data/projects';
import { ARTWORKS } from '@/data/artworks';
import { AWARDS } from '@/data/awards';
import { CONTACTS, HEADER_WIDGETS, HERO_SLIDES, SOCIAL, WHATSAPP } from '@/data/site';
/*
 * sanity.js (and the ~60KB @sanity/client behind it) is loaded on demand from
 * inside the effects below, keeping it out of the entry bundle — the fetches
 * only ever run after first paint, so nothing user-visible changes.
 */
const sanity = () => import('./sanity');

/*
 * These hooks return hardcoded data immediately (so the first paint is instant
 * and the site works without a CMS), then swap in live Sanity content once it
 * loads. Consumers key their Swiper/Isotope instances on the returned data so
 * they cleanly re-init when the live content arrives. See sanity.js.
 */

/*
 * Derive the filter tabs from the distinct categories present in `projects`.
 * Categories that match PROJECT_FILTERS keep that canonical order (so the tabs
 * read All · Architecture · Interior Design · …); any new category added in the
 * dashboard is appended after them.
 */
const filtersFromProjects = (projects) => {
  const present = new Map(); // filter slug -> display label
  projects.forEach((p) => {
    if (p.filter && p.category && !present.has(p.filter)) {
      present.set(p.filter, p.category);
    }
  });

  const ordered = [];
  const used = new Set();
  PROJECT_FILTERS.forEach((f) => {
    if (f.value === '*') return;
    const slug = f.value.replace(/^\./, '');
    if (present.has(slug)) {
      ordered.push({ label: present.get(slug), value: `.${slug}` });
      used.add(slug);
    }
  });
  present.forEach((label, slug) => {
    if (!used.has(slug)) ordered.push({ label, value: `.${slug}` });
  });

  return [{ label: 'All', value: '*' }, ...ordered];
};

export const useProjects = () => {
  const [projects, setProjects] = useState(PROJECTS);
  const [filters, setFilters] = useState(PROJECT_FILTERS);
  // `loading` lets the detail page wait for live data before deciding a slug is
  // unknown, so a Sanity-slugged card never bounces back mid-fetch.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    sanity()
      .then(({ fetchProjects }) => fetchProjects())
      .then((docs) => {
        if (!alive || !docs || docs.length === 0) return;
        setProjects(docs);
        setFilters(filtersFromProjects(docs));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  return { projects, filters, loading };
};

export const useArtworks = () => {
  const [artworks, setArtworks] = useState(ARTWORKS);
  // `loading` lets the detail page wait for live data before deciding a slug is
  // unknown, so a Sanity-slugged card never bounces back mid-fetch.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    sanity()
      .then(({ fetchArtworks }) => fetchArtworks())
      .then((docs) => {
        if (!alive || !docs || docs.length === 0) return;
        setArtworks(docs);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  return { artworks, loading };
};

export const useAwards = () => {
  const [awards, setAwards] = useState(AWARDS);

  useEffect(() => {
    let alive = true;
    sanity()
      .then(({ fetchAwards }) => fetchAwards())
      .then((docs) => {
      if (!alive || !docs || docs.length === 0) return;
      setAwards(docs);
    });
    return () => {
      alive = false;
    };
  }, []);

  return { awards };
};

export const useHeroSlides = () => {
  const [slides, setSlides] = useState(HERO_SLIDES);

  useEffect(() => {
    let alive = true;
    sanity()
      .then(({ fetchHeroSlides }) => fetchHeroSlides())
      .then((urls) => {
      if (!alive || !urls || urls.length === 0) return;
      setSlides(urls);
    });
    return () => {
      alive = false;
    };
  }, []);

  return { slides };
};

/*
 * Site-wide contact + social details, editable in the dashboard's Site Settings
 * document. Each group falls back to its built-in value, so an empty (or
 * missing) document leaves the site exactly as it is.
 */
const LOCAL_SETTINGS = {
  social: SOCIAL,
  whatsapp: WHATSAPP,
  email: HEADER_WIDGETS.email,
  phone: HEADER_WIDGETS.phone,
  contacts: CONTACTS,
  // No selection made in the dashboard: the homepage slider shows every project.
  featured: null,
};

export const useSiteSettings = () => {
  const [settings, setSettings] = useState(LOCAL_SETTINGS);

  useEffect(() => {
    let alive = true;
    sanity()
      .then(({ fetchSiteSettings }) => fetchSiteSettings())
      .then((live) => {
        if (!alive || !live) return;
        setSettings({
          social: live.social || LOCAL_SETTINGS.social,
          whatsapp: live.whatsapp || LOCAL_SETTINGS.whatsapp,
          email: live.email || LOCAL_SETTINGS.email,
          phone: live.phone || LOCAL_SETTINGS.phone,
          contacts: live.contacts || LOCAL_SETTINGS.contacts,
          featured: live.featured || LOCAL_SETTINGS.featured,
        });
      });
    return () => {
      alive = false;
    };
  }, []);

  return settings;
};
