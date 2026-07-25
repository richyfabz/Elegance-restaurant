export type SpiceLevel = 0 | 1 | 2 | 3;

export type MenuItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image: string;
  images: string[];
  featured?: boolean;
  available: boolean;
  spiceLevel?: SpiceLevel;
  tags?: string[];
  dietary?: string[];
  sectionNote?: string;
  options?: MenuOption[];
  createdAt: string;
  updatedAt: string;
};

export type MenuOption = {
  id: string;
  label: string;
  priceDelta: number;
};

export type CartLine = {
  itemId: string;
  quantity: number;
  specialInstructions?: string;
};

export type CartState = {
  lines: CartLine[];
  orderMethod: 'pickup' | 'delivery';
  branchId: string;
  preferredDate: string;
  preferredTime: string;
  deliveryAddress: string;
  landmark: string;
  specialInstructions: string;
};

export type PreOrderPayload = {
  fullName: string;
  phone: string;
  email: string;
  orderMethod: 'pickup' | 'delivery';
  preferredDate: string;
  preferredTime: string;
  branchId: string;
  deliveryAddress?: string;
  landmark?: string;
  specialRequest?: string;
  allergyNotice?: string;
  preferredContactMethod: 'phone' | 'whatsapp' | 'email';
  consent: boolean;
  items: Array<{ itemId: string; quantity: number; specialInstructions?: string }>;
  summary: {
    subtotal: number;
    deliveryFee: number;
    total: number;
  };
};

export type ReservationPayload = {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: string;
  occasion: string;
  otherOccasionDetails?: string;
  branchId: string;
  accessibilityNeeds?: string;
  specialRequest?: string;
  allergyInformation?: string;
  consent: boolean;
};
