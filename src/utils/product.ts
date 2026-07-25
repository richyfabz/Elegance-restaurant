import { getProductRecordById, getProductRecordBySlug, getProductRecords, mapRecordToMenuItem } from '@/services/productStore';

export function getMenuItemById(id: string) {
  const record = getProductRecordById(id);
  return record ? mapRecordToMenuItem(record) : undefined;
}

export function getMenuItemBySlug(slug: string) {
  const record = getProductRecordBySlug(slug);
  return record ? mapRecordToMenuItem(record) : undefined;
}

export function getAllMenuItems() {
  return getProductRecords().map(mapRecordToMenuItem);
}
