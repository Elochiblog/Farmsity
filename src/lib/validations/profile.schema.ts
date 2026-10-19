import { z } from 'zod';

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, 'Enter your first name'),
  lastName: z.string().trim().min(2, 'Enter your last name'),
  email: z.union([z.literal(''), z.email('Enter a valid email address')]),
});
export type ProfileValues = z.infer<typeof profileSchema>;

export const addressSchema = z.object({
  label: z
    .string()
    .trim()
    .min(2, 'Name this address, e.g. Home')
    .max(24, 'Keep it under 24 characters'),
  address: z.string().trim().min(5, 'Enter the street address'),
  area: z.string().trim().min(2, 'Enter the area or LGA'),
  landmark: z.string().trim().max(60).optional(),
  primary: z.boolean(),
});
export type AddressValues = z.infer<typeof addressSchema>;
