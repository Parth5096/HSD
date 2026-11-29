/*
 * A portfolio project. One uploaded image is cropped by the website into both
 * the square grid thumbnail and the tall slider thumbnail, using the hotspot
 * you set here — so pick the focal point and you're done.
 *
 * `category` is free text (e.g. "House Interior"); the website turns it into a
 * filter tab automatically, so reusing the same wording groups projects together.
 */
export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      description:
        'Shown on the card and used to build the filter tabs. Reuse the exact wording to group projects (e.g. "House Interior", "Interior Design").',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      description:
        'One image per project. Click "Edit hotspot" to choose the focal point that stays visible when the image is cropped to square and tall shapes.',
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
      name: 'facts',
      title: 'Facts',
      type: 'array',
      description:
        'Project specs shown as a row under the title (e.g. Location · Area · Year · Type).',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'value', title: 'Value', type: 'string' },
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        },
      ],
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
              description: 'Short label (e.g. "Living Space").',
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
    select: { title: 'title', subtitle: 'category', media: 'image' },
  },
};
