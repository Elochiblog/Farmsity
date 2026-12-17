import { z } from 'zod';
import { BUSINESS_TYPES, NIGERIAN_BANKS, YEARS_FARMING, MAX_FARM_PRODUCE } from '@/lib/constants';
import { DELIVERY_DAYS, KITCHEN_DELIVERY_DAYS, RECEIVING_WINDOWS } from '@/lib/delivery/zones';
import { HOUSEHOLD_SIZES } from '@/lib/signup/staples';
import { emailSchema, passwordSchema, phoneSchema } from './auth.schema';
import { fullAddress } from './profile.schema';

const optionalEmail = z.union([z.literal(''), z.email('Enter a valid email address')]);
const ticked = (message: string) => z.boolean().refine((v) => v, message);
const picked = <T extends readonly [string, ...string[]]>(options: T, message: string) =>
  z.union([z.literal(''), z.enum(options)]).refine((v) => v !== '', { message });

/* ── Both sign-ups, step 1: your account (email + password to sign in, phone to reach you) ── */

/** What the draft keeps between steps (sessionStorage). The password is never stored. */
export const signupContactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(60, 'Keep it under 60 characters'),
  email: emailSchema,
  phone: phoneSchema,
});
export type SignupContactValues = z.input<typeof signupContactSchema>;

export const signupAccountSchema = signupContactSchema.extend({ password: passwordSchema });
export type SignupAccountValues = z.input<typeof signupAccountSchema>;

/* ── Buyer: 1 Account → account type → 2 Kitchen (with staples) / Home → 3 Starter basket ── */

export const businessDetailsSchema = z.object({
  businessName: z.string().trim().min(2, 'Enter your business name').max(60),
  businessType: picked(BUSINESS_TYPES, 'Choose your type of business'),
  /** First is the main kitchen; more for businesses that cook in several places */
  addresses: z.array(fullAddress).min(1).max(5, 'Add up to 5 locations'),
  deliveryDays: z.array(z.enum(KITCHEN_DELIVERY_DAYS)).min(1, 'Choose at least one delivery day'),
  receivingWindow: picked(RECEIVING_WINDOWS, 'Choose when someone can receive deliveries'),
  /** Tax ID for VAT invoices — optional at sign-up */
  tin: z
    .string()
    .trim()
    .regex(/^(\d[\d-]{7,14})?$/, 'Enter your TIN as digits (8 to 15), or leave it blank')
    .optional(),
});
export type BusinessDetailsValues = z.input<typeof businessDetailsSchema>;

export const homeDetailsSchema = z.object({
  firstName: z.string().trim().min(2, 'Enter your first name').max(40),
  address: fullAddress,
  householdSize: picked(HOUSEHOLD_SIZES, 'Choose how many people you cook for'),
  deliveryDay: picked(DELIVERY_DAYS, 'Choose a delivery day'),
});
export type HomeDetailsValues = z.input<typeof homeDetailsSchema>;

export const staplesSchema = z.object({
  items: z
    .array(z.object({ id: z.string(), quantity: z.number().int().min(0).max(999) }))
    .refine((items) => items.some((i) => i.quantity > 0), 'Add at least one item'),
  days: z.array(z.enum(KITCHEN_DELIVERY_DAYS)).min(1, 'Choose at least one delivery day'),
});
export type StaplesValues = z.input<typeof staplesSchema>;

/* ── Farmer: 1 Account → 2 Your farm ─────────────────────────────── */

export const FARMER_SUPPLIES = ['Crops', 'Fish', 'Meat or poultry'] as const;
export const FARMER_CROPS = [
  'Tomatoes',
  'Tatashe',
  'Shombo',
  'Ata rodo',
  'Onions',
  'Yam',
  'Ugu',
  'Plantain',
] as const;
export const FARMER_LANGUAGES = ['English', 'Yoruba', 'Hausa', 'Igbo', 'Pidgin'] as const;

export const farmerApplicationSchema = z
  .object({
    farmName: z.string().trim().min(2, 'Enter your farm name').max(60),
    location: z.string().trim().min(3, 'Enter your town and state').max(80),
    landmark: z.string().trim().min(3, 'Enter a market or landmark near your farm').max(80),
    supplies: z.array(z.enum(FARMER_SUPPLIES)).min(1, 'Choose what you supply'),
    crops: z.array(z.enum(FARMER_CROPS)),
    farmSize: z.string().trim().min(1, 'Enter the approximate size').max(30),
    language: picked(FARMER_LANGUAGES, 'Choose a language'),
    agreeTerms: ticked('Please agree to the Farmer terms'),
  })
  .superRefine((v, ctx) => {
    if (v.supplies.includes('Crops') && v.crops.length === 0) {
      ctx.addIssue({ code: 'custom', path: ['crops'], message: 'Choose at least one crop' });
    }
  });
export type FarmerApplicationValues = z.input<typeof farmerApplicationSchema>;

/* ── Farmer profile page (farm details + payout account) ─────────── */
/* The three building blocks below are composed into the two exported schemas. */

const farmerAboutSchema = z.object({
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

const farmerFarmSchema = z.object({
  farmName: z.string().trim().min(2, 'Enter your farm name').max(60),
  farmSize: z.string().trim().min(1, 'Enter the approximate size').max(30),
  /** From the crop list or typed by the farmer */
  produce: z
    .array(z.string().trim().min(2).max(40))
    .min(1, 'Add at least one thing you grow')
    .max(MAX_FARM_PRODUCE, `Pick up to ${MAX_FARM_PRODUCE} main crops`),
  yearsFarming: picked(YEARS_FARMING, 'Choose how long you have been farming'),
});

const farmerBankSchema = z.object({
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

/** Farm profile (farmer Settings page): about + farm details. The email is the sign-in detail and stays fixed. */
export const farmProfileSchema = farmerAboutSchema
  .omit({ email: true })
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
