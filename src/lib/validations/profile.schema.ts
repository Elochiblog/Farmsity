import { z } from 'zod';
import { BUSINESS_TYPES } from '@/lib/constants';
import { phoneSchema } from './auth.schema';

/** Buyer Profile page. The email is the sign-in detail and stays fixed; the phone is a contact number. */
export const profileSchema = z.object({
  firstName: z.string().trim().min(2, 'Enter your first name'),
  lastName: z.string().trim().min(2, 'Enter your last name'),
  phone: phoneSchema,
});
export type ProfileValues = z.input<typeof profileSchema>;

/** Business accounts also edit the business name (shown instead of the person's name). */
export const businessProfileSchema = profileSchema.extend({
  businessName: z.string().trim().min(2, 'Enter your business name').max(60),
  businessType: z.union([z.literal(''), z.enum(BUSINESS_TYPES)]),
});

/** Full delivery address in one field, area included ("12 Admiralty Way, Lekki Phase 1"). */
export const fullAddress = z
  .string()
  .trim()
  .min(8, 'Enter your full address, including the area')
  .max(160, 'Keep the address under 160 characters');

export const addressSchema = z.object({
  label: z
    .string()
    .trim()
    .min(2, 'Name this address, e.g. Home')
    .max(24, 'Keep it under 24 characters'),
  address: fullAddress,
  landmark: z.string().trim().max(60).optional(),
  instructions: z.string().trim().max(120, 'Keep it under 120 characters').optional(),
  primary: z.boolean(),
});
export type AddressValues = z.infer<typeof addressSchema>;
