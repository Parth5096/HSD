export const SOCIAL = [
  { icon: 'fa-instagram', label: 'Instagram', href: "https://www.instagram.com/studiohsd/" },
  { icon: 'fa-linkedin', label: 'LinkedIn', href: "https://www.linkedin.com/company/studio-hsd-l-architecture-and-interior-design/" },
];

/* Floating WhatsApp CTA. `href` uses wa.me with the number in international
 * digits (no +, spaces or dashes) plus a prefilled enquiry message. */
export const WHATSAPP = {
  href: 'https://wa.me/918209210377?text=Hi%20Studio%20HSD%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  label: 'Chat with us on WhatsApp',
};

/** Hero carousel slides. Ken-Burns pan direction alternates per slide. */
export const HERO_SLIDES = [
  '/assets/img/01.jpeg',
  '/assets/img/02.jpeg',
  '/assets/img/03.jpeg',
  '/assets/img/04.jpeg',
  '/assets/img/05.jpeg',
];

/** Email + phone shown in the mobile overlay menu's footer widgets. */
export const HEADER_WIDGETS = {
  email: 'info@studiohsd.in',
  phone: '+91 820 921 0377',
};

export const FOOTER = {
  tagline: 'Architecture & Interior Design Studio.',
  phone: { text: '+91 820 921 0377', href: 'tel:+918209210377' },
  emails: [
    { label: 'Enquiries', text: 'info@studiohsd.in', href: 'mailto:info@studiohsd.in' },
    { label: 'Careers', text: 'contactstudiohsd@gmail.com', href: 'mailto:contactstudiohsd@gmail.com' },
  ],
  menu: ['Terms of Usage', 'Privacy Policy', 'Cookies Policy'],
  copyright: '© 2026 Studio HSD. All rights reserved.',
};

export const CONTACTS = [
  {
    icon: 'phone',
    label: 'Call us',
    items: [{ text: '+91 820 921 0377', href: 'tel:+918209210377' }],
  },
  {
    icon: 'mail',
    label: 'Enquiries',
    items: [{ text: 'info@studiohsd.in', href: 'mailto:info@studiohsd.in' }],
  },
  {
    icon: 'work',
    label: 'Careers',
    items: [{ text: 'contactstudiohsd@gmail.com', href: 'mailto:contactstudiohsd@gmail.com' }],
  },
];

/*
 * `filter` deep-links each service to the projects grid. It matches a
 * PROJECT_FILTERS value; '*' means open Projects with "All" selected. The grid
 * reads it from the `?filter=` query param (leading dot stripped). Architecture
 * and Product Design have no dedicated projects yet, so they land on "All".
 */
export const SERVICES = [
  { heading: 'Architecture', filter: '.architecture' },
  { heading: 'Interiors', filter: '.interior-design' },
  { heading: 'Product Design', filter: '.product-design' },
];

export const ABOUT_COUNTERS = [
  { target: 7, label: 'Years experience' },
  { target: 50, label: 'Project Handovers' },
  { target: 12, label: 'Times Awarded' },
  { target: 57, label: 'Successful Cases' },
];

export const AWARDS = [
  {
    year: '2025',
    items: [
      'Interior Agency of the Year',
      'Best Interior Design Solution',
      'Multicultural Agency of the Year',
    ],
  },
  {
    year: '2024',
    items: ['Best Industrial Object Design', 'Creative Landscape Composition'],
  },
  {
    year: '2024',
    items: [
      'Agency of the Year',
      'Best Digital Solution',
      'Production Company of the Year',
      'Design Agency of the Year',
    ],
  },
  {
    year: '2023',
    items: [
      'Creative Landscape Composition',
      'Best Interior Design Solution',
      'Multicultural Agency of the Year',
    ],
  },
];
