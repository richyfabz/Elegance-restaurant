import { restaurantConfig } from '@/config/restaurant';
import { buildTimeSlots, getWeekdayKey } from '@/utils/date';

export function getBranch(branchId: string) {
  return restaurantConfig.locations.find((location) => location.id === branchId) ?? restaurantConfig.locations[0]!;
}

export function getServiceHours(branchId: string, date: Date) {
  const branch = getBranch(branchId);
  return branch?.openingHours[getWeekdayKey(date)] ?? null;
}

export function getAvailableSlots(branchId: string, date: Date) {
  const hours = getServiceHours(branchId, date);
  if (!hours) {
    return [];
  }
  return buildTimeSlots(hours.open, hours.close);
}

export function isValidServiceTime(branchId: string, date: Date, time: string) {
  const slots = getAvailableSlots(branchId, date);
  return slots.includes(time);
}

export function formatBranchSummary(branchId: string) {
  const branch = getBranch(branchId);
  return `${branch.name} · ${branch.city}`;
}
