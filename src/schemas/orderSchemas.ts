import { z } from 'zod';
import { isReservationDateTimeAllowed, isReservationYear } from '@/utils/date';

const phonePattern = /^\+?[0-9\s-]{9,}$/;
const occasionOptions = [
  'No special occasion',
  'Birthday',
  'Anniversary',
  'Date night',
  'Business meal',
  'Family gathering',
  'Celebration',
  'Other',
] as const;

export const preOrderSchema = z
  .object({
    fullName: z.string().min(2, 'Enter your full name.'),
    phone: z.string().regex(phonePattern, 'Enter a valid phone number.'),
    email: z.string().email('Enter a valid email address.'),
    orderMethod: z.enum(['pickup', 'delivery']),
    preferredDate: z.string().min(1, 'Choose a date.'),
    preferredTime: z.string().min(1, 'Choose a time.'),
    branchId: z.string().min(1, 'Choose a branch.'),
    deliveryAddress: z.string().optional().or(z.literal('')),
    landmark: z.string().optional().or(z.literal('')),
    specialRequest: z.string().optional().or(z.literal('')),
    allergyNotice: z.string().optional().or(z.literal('')),
    preferredContactMethod: z.enum(['phone', 'whatsapp', 'email']),
    consent: z.literal(true, { errorMap: () => ({ message: 'Consent is required.' }) }),
  })
  .superRefine((value, context) => {
    if (value.orderMethod === 'delivery' && !value.deliveryAddress?.trim()) {
      context.addIssue({ code: 'custom', message: 'Delivery address is required for delivery.', path: ['deliveryAddress'] });
    }
  });

export const reservationSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name.'),
  phone: z.string().regex(phonePattern, 'Enter a valid phone number.'),
  email: z.string().email('Enter a valid email address.'),
  date: z.string().min(1, 'Choose a date.'),
  time: z.string().min(1, 'Choose a time.'),
  guests: z.coerce.number().min(1, 'Choose at least one guest.').max(50, 'We can accept up to 50 guests online.'),
  seatingPreference: z.string().min(1, 'Choose a seating preference.'),
  occasion: z.enum(occasionOptions),
  otherOccasionDetails: z.string().max(80, 'Keep the extra occasion note to 80 characters or fewer.').optional().or(z.literal('')),
  branchId: z.string().min(1, 'Choose a branch.'),
  accessibilityNeeds: z.string().max(100, 'Accessibility requests must be 100 characters or fewer.').optional().or(z.literal('')),
  specialRequest: z.string().max(50, 'Special requests must be 50 characters or fewer.').optional().or(z.literal('')),
  allergyInformation: z.string().max(50, 'Allergy information must be 50 characters or fewer.').optional().or(z.literal('')),
  consent: z.literal(true, { errorMap: () => ({ message: 'Consent is required.' }) }),
}).superRefine((value, context) => {
  if (!isReservationYear(value.date)) {
    context.addIssue({
      code: 'custom',
      message: 'Reservations are available for 2026 only.',
      path: ['date'],
    });
  }

  if (!isReservationDateTimeAllowed(value.date, value.time)) {
    context.addIssue({
      code: 'custom',
      message: 'Choose a time within the next 48 hours and within the restaurant opening hours.',
      path: ['time'],
    });
  }

  if (value.occasion === 'Other' && !value.otherOccasionDetails?.trim()) {
    context.addIssue({
      code: 'custom',
      message: 'Tell us a little more about the occasion.',
      path: ['otherOccasionDetails'],
    });
  }
});
