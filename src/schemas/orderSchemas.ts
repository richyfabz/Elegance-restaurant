import { z } from 'zod';

const phonePattern = /^\+?[0-9\s-]{9,}$/;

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
  guests: z.coerce.number().min(1).max(20, 'We can only accept up to 20 guests online.'),
  seatingPreference: z.string().min(1, 'Choose a seating preference.'),
  occasion: z.string().min(1, 'Tell us the occasion or choose general dining.'),
  branchId: z.string().min(1, 'Choose a branch.'),
  accessibilityNeeds: z.string().optional().or(z.literal('')),
  specialRequest: z.string().optional().or(z.literal('')),
  allergyInformation: z.string().optional().or(z.literal('')),
  consent: z.literal(true, { errorMap: () => ({ message: 'Consent is required.' }) }),
});
