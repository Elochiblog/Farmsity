import { z } from 'zod';
import {
  BUSINESS_TYPE_KEYS,
  BUY_FREQUENCY_KEYS,
  CONTACT_ROLE_KEYS,
  FARM_PRODUCE_KEYS,
  HEARD_FROM_KEYS,
  HOUSEHOLD_SIZE_KEYS,
  PRODUCE_KEYS,
  SPEND_BANDS,
  SPEND_PERIOD_KEYS,
  TRUCK_ACCESS_KEYS,
} from '@/lib/waitlist/options';
import { emailSchema, phoneSchema } from './auth.schema';

/*
 * The pre-launch waitlist form. The API (farmsity-api/src/waitlist/waitlist.schemas.ts) checks the
 * same values with the same messages: change both together. The API accepts the questions as
 * optional (so an older copy of this form still works); this form is what requires them.
 */

export const WAITLIST_ROLES = ['household', 'business', 'farmer'] as const;
export type WaitlistRole = (typeof WAITLIST_ROLES)[number];

/** A select left on its placeholder is '' */
const choice = <K extends string>(keys: readonly [K, ...K[]]) =>
  z.union([z.literal(''), z.enum(keys)]);

export const waitlistSchema = z
  .object({
    role: z.enum(WAITLIST_ROLES, 'Choose who you are'),
    firstName: z.string().trim().min(2, 'Enter your first name').max(40),
    email: emailSchema,
    /** '' means none (required for businesses, farms and WhatsApp updates) */
    phone: z.union([z.literal(''), phoneSchema]),
    whatsappOptIn: z.boolean(),
    heardFrom: choice(HEARD_FROM_KEYS),
    /** Buyers: their Lagos area (a dropdown). Farms: their town or local government area */
    area: z.string().trim().max(80, 'Keep it under 80 characters'),

    // Food business
    businessName: z.string().trim().max(60),
    businessType: choice(BUSINESS_TYPE_KEYS),
    contactRole: choice(CONTACT_ROLE_KEYS),
    /** Typed as text, checked as a whole number */
    branches: z.string().trim(),
    buyFrequency: choice(BUY_FREQUENCY_KEYS),

    // Business + home
    spendPeriod: z.enum(SPEND_PERIOD_KEYS),
    spendBand: z.string(),
    buysMost: z.array(z.enum(PRODUCE_KEYS)),

    // Home
    householdSize: choice(HOUSEHOLD_SIZE_KEYS),

    // Farm
    farmName: z.string().trim().max(80, 'Keep it under 80 characters'),
    farmState: z.string(),
    grows: z.array(z.enum(FARM_PRODUCE_KEYS)),
    weeklyHarvest: z.string().trim().max(120, 'Keep it under 120 characters'),
    truckAccess: choice(TRUCK_ACCESS_KEYS),
  })
  .superRefine((v, ctx) => {
    const need = (ok: boolean, path: keyof typeof v, message: string) => {
      if (!ok) ctx.addIssue({ code: 'custom', path: [path], message });
    };
    const farm = v.role === 'farmer';

    need(!!v.heardFrom, 'heardFrom', 'Tell us how you heard about us');
    need(
      v.area.length >= 2,
      'area',
      farm ? 'Enter your town or local government area' : 'Choose your area',
    );
    if (farm || v.role === 'business') {
      need(
        !!v.phone,
        'phone',
        farm ? 'Add a number our team can call' : 'Add a number for your kitchen',
      );
    } else if (v.whatsappOptIn) {
      need(!!v.phone, 'phone', 'Add your phone number for WhatsApp updates');
    }

    if (v.role === 'business') {
      need(v.businessName.length >= 2, 'businessName', 'Enter your business name');
      need(!!v.businessType, 'businessType', 'Choose your type of business');
      const branches = Number(v.branches);
      need(
        /^\d+$/.test(v.branches) && branches >= 1 && branches <= 1000,
        'branches',
        'Enter a number from 1 to 1,000',
      );
      need(!!v.buyFrequency, 'buyFrequency', 'Choose how often you buy');
      need(!!v.contactRole, 'contactRole', 'Choose your role');
    }
    if (v.role === 'household') {
      need(!!v.householdSize, 'householdSize', 'Choose your household size');
    }
    if (v.role === 'business' || v.role === 'household') {
      need(
        SPEND_BANDS[v.role][v.spendPeriod].includes(v.spendBand),
        'spendBand',
        'Choose how much you spend',
      );
      need(v.buysMost.length > 0, 'buysMost', 'Choose at least one');
    }
    if (farm) {
      need(v.farmName.length >= 2, 'farmName', 'Enter your farm name');
      need(!!v.farmState, 'farmState', 'Choose your state');
      need(v.grows.length > 0, 'grows', 'Choose at least one');
      need(!!v.truckAccess, 'truckAccess', 'Choose an answer');
    }
  });
export type WaitlistValues = z.input<typeof waitlistSchema>;
