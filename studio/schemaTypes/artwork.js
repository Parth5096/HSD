/*
 * A single artwork in the gallery. Like `project`, one uploaded image is cropped
 * by the website into the tall gallery card using the hotspot you set here — so
 * pick the focal point and you're done.
 *
 * `medium` is free text (e.g. "Oil on Canvas", "Digital", "Sculpture"); the
 * website shows it as the eyebrow under each title. Reusing the same wording
 * keeps the gallery reading consistently.
 */
export default {
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'medium',
      title: 'Medium',
      type: 'string',
      description:
        'Shown as the eyebrow beneath the title (e.g. "Oil on Canvas", "Digital", "Sculpture").',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      description:
        'One image per artwork. A tall (portrait) image works best. Click "Edit hotspot" to choose the focal point that stays visible when the image is cropped. Also used as the hero on the detail page.',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 2,
      description:
        'One or two sentences shown under the title on the detail page (the subtitle line).',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description:
        'A longer description shown below the title on the artwork detail page.',
    },
    {
      name: 'lead',
      title: 'Description headline',
      type: 'text',
      rows: 2,
      description: 'The short bold statement on the left of the description block.',
    },
    {
      name: 'overview',
      title: 'Description paragraphs',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'The body paragraphs shown beside the headline. Add one block per paragraph.',
    },
    {
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      description:
        'The images shown on the detail page (full-width bands and paired grids) and in the lightbox.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'Short label (e.g. "Detail Study").',
            },
          ],
          preview: { select: { title: 'caption', media: 'image' } },
        },
      ],
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Auto-generated URL id. Click "Generate" from the title.',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'medium', media: 'image' },
  },
};
