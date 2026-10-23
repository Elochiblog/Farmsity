import { z } from 'zod';
import { phoneSchema } from './auth.schema';

/** Ops adds a farmer to the onboarding pipeline (same rules as farmer sign-up, worded for Ops). */
export const applicantSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Enter the farmer's full name")
    .max(60)
    .refine((v) => v.includes(' '), 'Enter their first and last name'),
  location: z.string().trim().min(3, 'Enter the town and state, e.g. Ikenne, Ogun State').max(80),
  specialty: z.string().trim().min(2, 'Enter what they mainly grow').max(40),
  phone: phoneSchema,
  yearsFarming: z
    .string()
    .trim()
    .refine((v) => /^\d{1,2}$/.test(v) && Number(v) <= 70, 'Enter years as a number, e.g. 12')
    .transform(Number),
  acreage: z.string().trim().min(1, 'Enter the farm size').max(30),
});
export type ApplicantValues = z.input<typeof applicantSchema>;

export const VISIT_WINDOWS = ['Morning (8am – 12pm)', 'Afternoon (12pm – 4pm)'] as const;

export const fieldVisitSchema = z.object({
  date: z.iso
    .date('Choose a visit date')
    .refine((v) => v >= new Date().toISOString().slice(0, 10), 'Choose today or a later date'),
  window: z.enum(VISIT_WINDOWS),
});
export type FieldVisitValues = z.infer<typeof fieldVisitSchema>;

/** "1,500" / "₦1500" → 150000 kobo; NaN when it isn't a number. */
const nairaToKobo = (v: string) => Math.round(Number(v.replace(/[₦,\s]/g, '')) * 100);

/** Ops Settings → delivery pricing (naira typed, stored as kobo). */
export const deliveryPricingSchema = z.object({
  fee: z
    .string()
    .trim()
    .refine((v) => {
      const k = nairaToKobo(v);
      return Number.isFinite(k) && k >= 0 && k <= 500_000;
    }, 'Enter a fee between ₦0 and ₦5,000')
    .transform(nairaToKobo),
  freeMin: z
    .string()
    .trim()
    .refine((v) => {
      const k = nairaToKobo(v);
      return Number.isFinite(k) && k >= 100_000 && k <= 20_000_000;
    }, 'Enter an amount between ₦1,000 and ₦200,000')
    .transform(nairaToKobo),
});
export type DeliveryPricingValues = z.input<typeof deliveryPricingSchema>;
