/*
 * An award or press feature shown on the Awards page. Each becomes an
 * image-forward card: a year badge over the image, then the awarding body and
 * the award/feature title.
 */
export default {
  name: 'award',
  title: 'Award',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The award or feature name.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'org',
      title: 'Organisation',
      type: 'string',
      description: 'The awarding body or publication (shown as the eyebrow).',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'Shown as a badge over the image (e.g. "2025").',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'A landscape image works best (shown at 4:3 on the card).',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'org', media: 'image' },
  },
};
