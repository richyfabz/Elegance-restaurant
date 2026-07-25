export const weekdayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;
export const reservationYear = 2026;
export const reservationWindowHours = 48;
export const reservationSlotIntervalMinutes = 15;

function pad(value: number) {
  return value.toString().padStart(2, '0');
}

export function parseDateTimeInput(dateValue: string, timeValue: string) {
  if (!dateValue || !timeValue) {
    return null;
  }

  const dateParts = dateValue.split('-').map(Number);
  const timeParts = timeValue.split(':').map(Number);
  if (dateParts.length !== 3 || timeParts.length !== 2) {
    return null;
  }

  const [yearRaw, monthRaw, dayRaw] = dateParts as [number, number, number];
  const [hourRaw, minuteRaw] = timeParts as [number, number];

  if ([yearRaw, monthRaw, dayRaw, hourRaw, minuteRaw].some((value) => Number.isNaN(value))) {
    return null;
  }

  const date = new Date(yearRaw, monthRaw - 1, dayRaw, hourRaw, minuteRaw, 0, 0);
  if (
    date.getFullYear() !== yearRaw ||
    date.getMonth() !== monthRaw - 1 ||
    date.getDate() !== dayRaw ||
    date.getHours() !== hourRaw ||
    date.getMinutes() !== minuteRaw
  ) {
    return null;
  }

  return date;
}

export function getWeekdayKey(date: Date) {
  return weekdayKeys[date.getDay()]!;
}

export function isPastDate(value: string) {
  const input = new Date(`${value}T23:59:59`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return input < today;
}

export function isReservationYear(value: string) {
  const input = new Date(`${value}T00:00:00`);
  return input.getFullYear() === reservationYear;
}

export function getReservationWindowEnd(now = new Date()) {
  const windowEnd = new Date(now.getTime() + reservationWindowHours * 60 * 60 * 1000);
  const yearEnd = new Date(reservationYear, 11, 31, 23, 59, 59, 999);
  return windowEnd < yearEnd ? windowEnd : yearEnd;
}

export function getReservationDateBounds(now = new Date()) {
  const minDate = `${pad(now.getFullYear())}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const maxDate = getReservationWindowEnd(now);
  const maxDateValue = `${pad(maxDate.getFullYear())}-${pad(maxDate.getMonth() + 1)}-${pad(maxDate.getDate())}`;
  return { minDate, maxDate: maxDateValue };
}

export function isReservationDateAllowed(dateValue: string, now = new Date()) {
  if (!dateValue || !isReservationYear(dateValue)) {
    return false;
  }

  const selected = new Date(`${dateValue}T00:00:00`);
  const max = getReservationWindowEnd(now);
  const latestAllowedDate = new Date(max.getFullYear(), max.getMonth(), max.getDate(), 23, 59, 59, 999);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  return selected >= today && selected <= latestAllowedDate;
}

export function isReservationDateTimeAllowed(dateValue: string, timeValue: string, now = new Date()) {
  const selected = parseDateTimeInput(dateValue, timeValue);
  if (!selected) {
    return false;
  }

  if (!isReservationDateAllowed(dateValue, now)) {
    return false;
  }

  const reservationEnd = getReservationWindowEnd(now);
  return selected.getTime() >= now.getTime() && selected.getTime() <= reservationEnd.getTime();
}

export function buildTimeSlots(open: string, close: string, intervalMinutes = reservationSlotIntervalMinutes) {
  const slots: string[] = [];
  const [startHourRaw, startMinuteRaw] = open.split(':');
  const [endHourRaw, endMinuteRaw] = close.split(':');
  const startHour = Number(startHourRaw);
  const startMinute = Number(startMinuteRaw ?? '0');
  const endHour = Number(endHourRaw);
  const endMinute = Number(endMinuteRaw ?? '0');
  if (Number.isNaN(startHour) || Number.isNaN(startMinute) || Number.isNaN(endHour) || Number.isNaN(endMinute)) {
    return slots;
  }

  const start = new Date(2026, 0, 1, startHour, startMinute, 0, 0);
  const end = new Date(2026, 0, 1, endHour, endMinute, 0, 0);

  for (let cursor = new Date(start); cursor <= end; cursor = new Date(cursor.getTime() + intervalMinutes * 60 * 1000)) {
    slots.push(`${pad(cursor.getHours())}:${pad(cursor.getMinutes())}`);
  }
  return slots;
}
