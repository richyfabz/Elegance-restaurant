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

function toMinutes(time: string) {
  const [hoursRaw, minutesRaw] = time.split(':');
  const hours = Number(hoursRaw);
  const minutes = Number(minutesRaw);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }
  return hours * 60 + minutes;
}

export function isValidServiceTime(branchId: string, date: Date, time: string) {
  const hours = getServiceHours(branchId, date);
  const selectedTime = toMinutes(time);
  if (!hours || selectedTime === null) {
    return false;
  }
  const openTime = toMinutes(hours.open);
  const closeTime = toMinutes(hours.close);
  if (openTime === null || closeTime === null) {
    return false;
  }
  return selectedTime >= openTime && selectedTime <= closeTime;
}

export function formatBranchSummary(branchId: string) {
  const branch = getBranch(branchId);
  return `${branch.name} · ${branch.city}`;
}
