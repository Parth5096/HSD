/*
 * Site-wide settings. Create ONE of these documents — the website reads the
 * first one it finds and uses it for the contact section, the contact page, the
 * menu's email/phone line, the footer's social icons, the floating WhatsApp
 * button and the homepage's "Selected Projects" slider.
 *
 * Leave a field empty and the website keeps its built-in value for that field,
 * so a half-filled document never blanks anything out.
 */
export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'phone',
      title: 'Phone',
      type: 'string',
      description:
        'Shown as written (e.g. "+91 820 921 0377"). The tap-to-call link is built from the digits automatically.',
    },
    {
      name: 'email',
      title: 'Enquiries email',
      type: 'string',
      description: 'The main contact address, also shown in the menu.',
    },
    {
      name: 'careersEmail',
      title: 'Careers email',
      type: 'string',
    },
    {
      name: 'whatsappNumber',
      title: 'WhatsApp number',
      type: 'string',
      description:
        'International digits only, no + or spaces (e.g. 918209210377). Drives the floating WhatsApp button.',
    },
    {
      name: 'whatsappMessage',
      title: 'WhatsApp message',
      type: 'string',
      description: 'Optional text pre-filled in the chat when someone taps the button.',
    },
    {
      name: 'featuredProjects',
      title: 'Selected Projects (homepage)',
      type: 'array',
      description:
        'The projects shown in the homepage "Selected Projects" slider, in this order — drag to reorder. Leave empty to show every project.',
      of: [{ type: 'reference', to: [{ type: 'project' }] }],
    },
    {
      name: 'instagram',
      title: 'Instagram URL',
      type: 'url',
    },
    {
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url',
    },
  ],
  preview: {
    select: { subtitle: 'email' },
    prepare: ({ subtitle }) => ({ title: 'Site Settings', subtitle }),
  },
};
