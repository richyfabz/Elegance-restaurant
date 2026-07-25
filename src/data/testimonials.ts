export type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  portrait: string;
  initials: string;
  isDemo: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Amina Bello',
    location: 'Lagos',
    quote: 'The jollof had that careful, smoky balance and the service felt genuinely warm.',
    rating: 5,
    initials: 'AB',
    portrait: '/img/office%20woman.webp',
    isDemo: true,
  },
  {
    id: 't2',
    name: 'Tunde Adebayo',
    location: 'Abuja',
    quote: 'Our reservation was smooth, and the table for six was ready when we arrived.',
    rating: 5,
    initials: 'TA',
    portrait: '/img/BUSINISE.jfif',
    isDemo: true,
  },
  {
    id: 't3',
    name: 'Ngozi Okafor',
    location: 'Port Harcourt',
    quote: 'The pepper level was just right, and the takeaway packaging held up beautifully.',
    rating: 5,
    initials: 'NO',
    portrait: '/img/Office%20aesthetic.webp',
    isDemo: true,
  },
];
