export const weekdayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export function getWeekdayKey(date: Date) {
  return weekdayKeys[date.getDay()]!;
}

export function isPastDate(value: string) {
  const input = new Date(`${value}T23:59:59`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return input < today;
}

export function buildTimeSlots(open: string, close: string) {
  const slots: string[] = [];
  const [startHourRaw] = open.split(':');
  const [endHourRaw] = close.split(':');
  const startHour = Number(startHourRaw);
  const endHour = Number(endHourRaw);
  if (Number.isNaN(startHour) || Number.isNaN(endHour)) {
    return slots;
  }
  for (let hour = startHour; hour <= endHour; hour += 1) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
    if (hour < endHour) {
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
  }
  return slots;
}
