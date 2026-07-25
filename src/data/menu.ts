import { getAllMenuItems, getMenuItemById as getMenuItemByIdFromStore } from '@/utils/product';

export const menuCategories = [
  'All',
  'Rice dishes',
  'Pasta',
  'Swallows',
  'Soups',
  'Grills',
  'Seafood',
  'Small chops',
  'Sides',
  'Desserts',
  'Drinks',
] as const;

export const menuItems = getAllMenuItems();

export const featuredMenuIds = ['nigerian-jollof', 'party-tray', 'yam-stew-sauce', 'suya-skewers'];

export const getMenuItemById = (id: string) => getMenuItemByIdFromStore(id);

export const currencyFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});
