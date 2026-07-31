import { buildGoogleMapsDirectionsUrl } from '@/utils/maps';

export type Branch = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  directionsUrl: string;
  deliveryAvailable: boolean;
  pickupAvailable: boolean;
  openingHours: Record<string, { open: string; close: string } | null>;
};

export const restaurantConfig = {
  name: 'Elegance',
  tagline: 'Nigerian dining, served with elegance.',
  description:
    'A refined Nigerian restaurant experience for memorable meals, careful pre-orders, private reservations, and doorstep delivery.',
  phone: '+234 000 000 0000',
  whatsapp: '+234 000 000 0000',
  email: 'hello@elegance.ng',
  notificationEmail: 'dammifabz@gmail.com',
  currency: 'NGN',
  socialLinks: [
    { label: 'Instagram', note: 'Coming soon' },
    { label: 'Facebook', note: 'Coming soon' },
    { label: 'X', note: 'Coming soon' },
  ],
  heroImage: '/img/download.webp',
  logoImage: '/img/embers%20logo.jpg',
  branchSelectorLabel: 'Choose branch',
  locations: [
    {
      id: 'victoria-island',
      name: 'Elegance Victoria Island',
      city: 'Lagos',
      address: 'Address placeholder, Victoria Island, Lagos',
      phone: '+234 000 000 0000',
      whatsapp: '+234 000 000 0000',
      directionsUrl: buildGoogleMapsDirectionsUrl('Address placeholder, Victoria Island, Lagos'),
      deliveryAvailable: true,
      pickupAvailable: true,
      openingHours: {
        mon: { open: '10:00', close: '22:00' },
        tue: { open: '10:00', close: '22:00' },
        wed: { open: '10:00', close: '22:00' },
        thu: { open: '10:00', close: '22:00' },
        fri: { open: '10:00', close: '23:00' },
        sat: { open: '10:00', close: '23:00' },
        sun: { open: '12:00', close: '21:00' },
      },
    },
    {
      id: 'abuja',
      name: 'Elegance Wuse',
      city: 'Abuja',
      address: 'Address placeholder, Wuse, Abuja',
      phone: '+234 000 000 0000',
      whatsapp: '+234 000 000 0000',
      directionsUrl: buildGoogleMapsDirectionsUrl('Address placeholder, Wuse, Abuja'),
      deliveryAvailable: true,
      pickupAvailable: true,
      openingHours: {
        mon: { open: '11:00', close: '22:00' },
        tue: { open: '11:00', close: '22:00' },
        wed: { open: '11:00', close: '22:00' },
        thu: { open: '11:00', close: '22:00' },
        fri: { open: '11:00', close: '23:00' },
        sat: { open: '11:00', close: '23:00' },
        sun: { open: '12:00', close: '21:00' },
      },
    },
  ] satisfies Branch[],
  deliveryZones: [
    { city: 'Lagos', summary: 'Selected areas across the island and mainland.' },
    { city: 'Abuja', summary: 'Core districts with same-day delivery windows.' },
  ],
  diningPromise: 'Freshly prepared, carefully packed, and served with warm hospitality.',
} as const;

export const motionTokens = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  durationFast: 0.2,
  durationBase: 0.45,
  durationSlow: 0.8,
  staggerTight: 0.06,
  staggerBase: 0.1,
};
