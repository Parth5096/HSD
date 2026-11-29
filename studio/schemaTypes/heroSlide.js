/*
 * One full-screen image in the homepage hero carousel. Add, remove, and reorder
 * these to change what shows at the top of the site.
 */
export default {
  name: 'heroSlide',
  title: 'Carousel Slide',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Label',
      type: 'string',
      description: 'Just a name to recognize this slide in the list (not shown on the site).',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'Large landscape image works best (shown full-screen behind the headline).',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: { title: 'title', media: 'image' },
    prepare({ title, media }) {
      return { title: title || 'Slide', media };
    },
  },
};
