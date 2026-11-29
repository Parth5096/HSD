import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

/*
 * Studio HSD content dashboard.
 *
 * projectId/dataset come from env vars (SANITY_STUDIO_PROJECT_ID / _DATASET) so
 * this file carries no secrets and works for any clone. Set them in studio/.env.
 *
 * The sidebar is organized so the two things the site owner manages most —
 * Projects and Carousel slides — are front and center.
 */
export default defineConfig({
  name: 'studio-hsd',
  title: 'Studio HSD — Dashboard',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Projects')
              .child(S.documentTypeList('project').title('Projects')),
            S.listItem()
              .title('Artworks')
              .child(S.documentTypeList('artwork').title('Artworks')),
            S.listItem()
              .title('Awards')
              .child(S.documentTypeList('award').title('Awards')),
            S.listItem()
              .title('Homepage Carousel')
              .child(S.documentTypeList('heroSlide').title('Carousel Slides')),
          ]),
    }),
    // "Vision" lets you test GROQ queries against your data — handy but optional.
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
