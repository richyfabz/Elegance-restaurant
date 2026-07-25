import type { MenuItem, MenuOption } from '@/types/menu';

export type ProductRecord = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  images: string[];
  availability: 'available' | 'sold_out';
  options: MenuOption[];
  featured?: boolean;
  spiceLevel?: MenuItem['spiceLevel'];
  tags?: string[];
  dietary?: string[];
  sectionNote?: string;
  created_at: string;
  updated_at: string;
};

const STORAGE_KEY = 'elegance-products-v1';

const seededProducts: ProductRecord[] = [
  {
    id: 'nigerian-jollof',
    name: 'Nigerian Jollof with Chicken',
    slug: 'nigerian-jollof-with-chicken',
    description: 'Party-style jollof rice with grilled chicken, ripe plantain, and a fresh side salad.',
    category: 'Rice dishes',
    price: 12500,
    images: ['/img/Nigerian%20jollof.jfif'],
    availability: 'available',
    options: [
      { id: 'extra-plantain', label: 'Extra plantain', priceDelta: 1500 },
      { id: 'fried-plantain', label: 'Swap to fried plantain', priceDelta: 1000 },
    ],
    featured: true,
    spiceLevel: 1,
    tags: ['crowd favourite', 'grilled'],
    dietary: ['halal-friendly'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'party-tray',
    name: 'Signature Party Tray',
    slug: 'signature-party-tray',
    description: 'A generous mixed tray of jollof, stews, and proteins for sharing.',
    category: 'Rice dishes',
    price: 32000,
    images: ['/img/download.webp'],
    availability: 'available',
    options: [{ id: 'extra-protein', label: 'Extra protein', priceDelta: 4500 }],
    featured: true,
    spiceLevel: 2,
    tags: ['sharing', 'event order'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'suya-skewers',
    name: 'Gizzard Shawarma Wrap',
    slug: 'gizzard-shawarma-wrap',
    description: 'A generous wrap with grilled gizzard, crunchy vegetables, and house sauce.',
    category: 'Small chops',
    price: 8900,
    images: ['/img/download%20(3).webp'],
    availability: 'available',
    options: [{ id: 'extra-sauce', label: 'Extra house sauce', priceDelta: 500 }],
    featured: true,
    spiceLevel: 1,
    tags: ['on the go'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'yam-stew-sauce',
    name: 'Yam and Fish Stew Sauce',
    slug: 'yam-and-fish-stew-sauce',
    description: 'Soft yam with rich fish stew sauce and tender pieces of fish.',
    category: 'Swallows',
    price: 14500,
    images: ['/img/download%20(2).webp'],
    availability: 'available',
    options: [{ id: 'extra-fish', label: 'Extra fish portion', priceDelta: 2500 }],
    featured: true,
    spiceLevel: 2,
    tags: ['classic', 'comforting'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'beef-spaghetti',
    name: 'Party Stir Fry Spaghetti with Meatballs',
    slug: 'party-stir-fry-spaghetti-with-meatballs',
    description: 'Stir fry spaghetti tossed with pepper base, vegetables, and juicy meatballs.',
    category: 'Pasta',
    price: 9800,
    images: ['/img/download%20(1).webp'],
    availability: 'available',
    options: [{ id: 'extra-meatballs', label: 'Extra meatballs', priceDelta: 1800 }],
    spiceLevel: 1,
    tags: ['family style'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'gizzard-wrap',
    name: 'Suya Skewers',
    slug: 'suya-skewers',
    description: 'Peppered beef skewers with the right heat, char, and street-side aroma.',
    category: 'Grills',
    price: 7600,
    images: ['/img/download%20(4).webp'],
    availability: 'available',
    options: [{ id: 'extra-pepper', label: 'Extra pepper sauce', priceDelta: 400 }],
    spiceLevel: 3,
    tags: ['spicy', 'grilled'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'pepper-fish',
    name: 'Char-Grilled Fish',
    slug: 'char-grilled-fish',
    description: 'Whole grilled fish finished with peppers, herbs, and citrus for a clean bite.',
    category: 'Seafood',
    price: 16800,
    images: ['/img/%D7%90%D7%95%D7%9B%D7%9C%20%D7%96%D7%94%20%D7%9B%D7%90%D7%9F.webp'],
    availability: 'available',
    options: [{ id: 'extra-citrus', label: 'Extra citrus dressing', priceDelta: 600 }],
    spiceLevel: 2,
    tags: ['whole fish', 'grilled'],
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
  {
    id: 'beans-and-plantain',
    name: 'Beans and Plantain',
    slug: 'beans-and-plantain',
    description: 'Soft beans with golden plantain for a simple, hearty side plate.',
    category: 'Sides',
    price: 4200,
    images: ['/img/20%20Foods%20That%20Many%20People%20Associate%20With%20Family___.jfif'],
    availability: 'available',
    options: [{ id: 'extra-plantain', label: 'Extra plantain', priceDelta: 1200 }],
    spiceLevel: 1,
    tags: ['side', 'vegetarian'],
    sectionNote: 'Content should be verified against the final menu list.',
    created_at: '2026-01-15T09:00:00.000Z',
    updated_at: '2026-07-25T09:00:00.000Z',
  },
];

function readStoredRecords() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return null;
    }
    return parsed.filter((item): item is ProductRecord => Boolean(item && typeof item === 'object' && 'id' in item));
  } catch {
    return null;
  }
}

function persistRecords(records: ProductRecord[]) {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getProductRecords() {
  const stored = readStoredRecords();
  if (stored && stored.length > 0) {
    return stored;
  }

  persistRecords(seededProducts);
  return seededProducts;
}

export function getProductRecordById(id: string) {
  return getProductRecords().find((item) => item.id === id) ?? null;
}

export function getProductRecordBySlug(slug: string) {
  return getProductRecords().find((item) => item.slug === slug) ?? null;
}

export function mapRecordToMenuItem(record: ProductRecord): MenuItem {
  return {
    id: record.id,
    name: record.name,
    slug: record.slug,
    description: record.description,
    price: record.price,
    category: record.category,
    image: record.images[0] ?? '',
    images: record.images,
    available: record.availability === 'available',
    spiceLevel: record.spiceLevel,
    tags: record.tags,
    dietary: record.dietary,
    sectionNote: record.sectionNote,
    featured: record.featured,
    options: record.options,
    createdAt: record.created_at,
    updatedAt: record.updated_at,
  };
}

export function getMenuItems() {
  return getProductRecords().map(mapRecordToMenuItem);
}
