import { z } from 'zod';
import { MONTHLY_VOLUMES } from '@/lib/business/plans';
import {
  BUSINESS_TYPES,
  MAX_FARM_PRODUCE,
  NIGERIAN_BANKS,
  ORDERS_PER_WEEK,
  YEARS_FARMING,
} from '@/lib/constants';
import { passwordSchema } from '@/lib/auth/password';
import { phoneSchema } from './auth.schema';
import { addressSchema, fullAddress } from './profile.schema';

const optionalEmail = z.union([z.literal(''), z.email('Enter a valid email address')]);
const ticked = (message: string) => z.boolean().refine((v) => v, message);

/* ── Buyer ────────────────────────────────────────────────────────
 * Household: 1 Account → 2 Delivery
 * Business:  1 Business details → 2 Procurement needs → 3 Plan
 */

export const buyerAccountSchema = z
  .object({
    accountType: z.enum(['household', 'business']),
    firstName: z.string().trim().min(2, 'Enter your first name').max(40),
    lastName: z.string().trim().min(2, 'Enter your last name').max(40),
    phone: phoneSchema,
    email: optionalEmail,
    /** Kept in memory only, never written to storage (see useSignupDraft) */
    password: passwordSchema,
    // Business only (empty for households)
    businessName: z.string().trim().max(60, 'Keep it under 60 characters'),
    businessType: z.union([z.literal(''), z.enum(BUSINESS_TYPES)]),
    address: z.string().trim().max(160),
  })
  .superRefine((v, ctx) => {
    if (v.accountType !== 'business') return;
    const need = (ok: boolean, path: string, message: string) =>
      ok || ctx.addIssue({ code: 'custom', path: [path], message });
    need(v.businessName.length >= 2, 'businessName', 'Enter your business name');
    need(v.businessType !== '', 'businessType', 'Choose your business type');
    need(v.email !== '', 'email', 'Enter an email for invoices and receipts');
    need(
      fullAddress.safeParse(v.address).success,
      'address',
      'Enter the full business address, including the area',
    );
  });
export type BuyerAccountValues = z.input<typeof buyerAccountSchema>;

export const buyerDeliverySchema = addressSchema.pick({ address: true, landmark: true });
export type BuyerDeliveryValues = z.input<typeof buyerDeliverySchema>;

const picked = <T extends readonly [string, ...string[]]>(options: T, message: string) =>
  z.union([z.literal(''), z.enum(options)]).refine((v) => v !== '', { message });

export const businessNeedsSchema = z.object({
  monthlyVolume: picked(MONTHLY_VOLUMES, 'Choose your usual monthly spend'),
  produce: z
    .array(z.string().trim().min(2).max(40))
    .min(1, 'Add at least one thing you buy')
    .max(MAX_FARM_PRODUCE, `Pick up to ${MAX_FARM_PRODUCE} items`),
  ordersPerWeek: picked(ORDERS_PER_WEEK, 'Choose how often you order'),
});
export type BusinessNeedsValues = z.input<typeof businessNeedsSchema>;

/* ── Farmer: 1 About you → 2 Your farm → 3 Verification ─────────── */

export const farmerAboutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Enter your full name')
    .max(60)
    .refine((v) => v.includes(' '), 'Enter your first and last name'),
  phone: phoneSchema,
  email: optionalEmail,
  location: z.string().trim().min(3, 'Enter your town and state').max(80),
});
export type FarmerAboutValues = z.input<typeof farmerAboutSchema>;

export const farmerFarmSchema = z.object({
  farmName: z.string().trim().min(2, 'Enter your farm name').max(60),
  farmSize: z.string().trim().min(1, 'Enter the approximate size').max(30),
  /** From the crop list or typed by the farmer */
  produce: z
    .array(z.string().trim().min(2).max(40))
    .min(1, 'Add at least one thing you grow')
    .max(MAX_FARM_PRODUCE, `Pick up to ${MAX_FARM_PRODUCE} main crops`),
  yearsFarming: picked(YEARS_FARMING, 'Choose how long you have been farming'),
});
export type FarmerFarmValues = z.input<typeof farmerFarmSchema>;

export const farmerBankSchema = z.object({
  accountNumber: z
    .string()
    .trim()
    .regex(/^\d{10}$/, 'Enter your 10-digit account number'),
  bank: picked(NIGERIAN_BANKS, 'Choose your bank'),
  accountName: z
    .string()
    .trim()
    .min(3, 'Enter the name on the account')
    .max(80, 'Keep it under 80 characters'),
  agreeCharter: ticked('Please agree to the Farmer Quality Charter'),
  confirmAccount: ticked('Please confirm this is your active account'),
});
export type FarmerBankValues = z.input<typeof farmerBankSchema>;

/** Farm profile (farmer Profile page): about + farm details, phone stays fixed. */
export const farmProfileSchema = farmerAboutSchema
  .omit({ phone: true })
  .extend(farmerFarmSchema.shape);
export type FarmProfileValues = z.input<typeof farmProfileSchema>;

/** Change payout account (farmer Profile page). */
export const payoutAccountSchema = farmerBankSchema.pick({
  accountNumber: true,
  bank: true,
  accountName: true,
  confirmAccount: true,
});
export type PayoutAccountValues = z.input<typeof payoutAccountSchema>;
