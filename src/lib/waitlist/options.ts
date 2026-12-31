import type { WaitlistRole } from '@/lib/validations/waitlist.schema';

/*
 * The answers the waitlist's questions accept, with the label people see. The keys are what the
 * API saves (farmsity-api/src/waitlist/waitlist.schemas.ts holds the same lists): add a key on
 * both sides, and never rename one, because saved entries keep the old key.
 */

type Options<K extends string> = readonly { value: K; label: string }[];
const keysOf = <K extends string>(o: Options<K>) => o.map((x) => x.value) as [K, ...K[]];
/** The label for a saved key (the key itself if it's one we no longer offer) */
export const labelOf = <K extends string>(o: Options<K>, key: string | undefined) =>
  key === undefined ? undefined : (o.find((x) => x.value === key)?.label ?? key);

export const HEARD_FROM = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'x', label: 'X (Twitter)' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'friend', label: 'A friend or family member' },
  { value: 'google', label: 'Google search' },
  { value: 'event', label: 'An event or market' },
  { value: 'farmsity_team', label: 'Someone from Farmsity' },
  { value: 'other', label: 'Somewhere else' },
] as const;
export const HEARD_FROM_KEYS = keysOf(HEARD_FROM);

export const BUSINESS_TYPES = [
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'caterer', label: 'Caterer' },
  { value: 'online_vendor', label: 'Online food vendor' },
  { value: 'hotel', label: 'Hotel' },
  { value: 'other', label: 'Other' },
] as const;
export const BUSINESS_TYPE_KEYS = keysOf(BUSINESS_TYPES);

export const CONTACT_ROLES = [
  { value: 'owner', label: 'Owner or manager' },
  { value: 'chef', label: 'Head chef or cook' },
  { value: 'purchasing', label: 'I buy for the kitchen' },
  { value: 'other', label: 'Something else' },
] as const;
export const CONTACT_ROLE_KEYS = keysOf(CONTACT_ROLES);

export const BUY_FREQUENCIES = [
  { value: 'daily', label: 'Daily' },
  { value: 'few_times_week', label: 'A few times a week' },
  { value: 'weekly', label: 'Weekly' },
] as const;
export const BUY_FREQUENCY_KEYS = keysOf(BUY_FREQUENCIES);

export const SPEND_PERIODS = [
  { value: 'week', label: 'Weekly' },
  { value: 'month', label: 'Monthly' },
] as const;
export const SPEND_PERIOD_KEYS = keysOf(SPEND_PERIODS);
export type SpendPeriod = (typeof SPEND_PERIOD_KEYS)[number];

/** Naira bands per audience and period: "<from>-<to>", or "<from>+" for the top band */
export const SPEND_BANDS: Record<
  'business' | 'household',
  Record<SpendPeriod, readonly string[]>
> = {
  business: {
    week: ['0-100000', '100000-300000', '300000-1000000', '1000000+'],
    month: ['0-400000', '400000-1200000', '1200000-4000000', '4000000+'],
  },
  household: {
    week: ['0-10000', '10000-25000', '25000-50000', '50000+'],
    month: ['0-40000', '40000-100000', '100000-200000', '200000+'],
  },
};

/** 300000 → "₦300,000", 1200000 → "₦1.2m" */
const amount = (n: number) =>
  n >= 1_000_000 ? `₦${(n / 1_000_000).toLocaleString('en-NG')}m` : `₦${n.toLocaleString('en-NG')}`;

/** "100000-300000" → "₦100,000 to ₦300,000", "0-100000" → "Under ₦100,000", "1000000+" → "Over ₦1m" */
export function bandLabel(band: string) {
  const [from, to] = band.replace('+', '-').split('-').map(Number);
  if (!to) return `Over ${amount(from)}`;
  if (!from) return `Under ${amount(to)}`;
  return `${amount(from)} to ${amount(to)}`;
}

/** "₦100,000 to ₦300,000 a week" */
export const spendLabel = (band: string, period?: string) =>
  `${bandLabel(band)}${period === 'month' ? ' a month' : period === 'week' ? ' a week' : ''}`;

export const PRODUCE = [
  { value: 'tomatoes', label: 'Tomatoes' },
  { value: 'peppers', label: 'Peppers' },
  { value: 'onions', label: 'Onions' },
  { value: 'leafy_greens', label: 'Leafy greens' },
  { value: 'okra', label: 'Okra' },
  { value: 'yam', label: 'Yam' },
  { value: 'potatoes', label: 'Potatoes' },
  { value: 'plantain', label: 'Plantain' },
  { value: 'fruit', label: 'Fruit' },
  { value: 'chicken', label: 'Chicken' },
  { value: 'eggs', label: 'Eggs' },
  { value: 'fish', label: 'Fish' },
  { value: 'goat_meat', label: 'Goat meat' },
] as const;
export const PRODUCE_KEYS = keysOf(PRODUCE);

export const HOUSEHOLD_SIZES = [
  { value: '1-2', label: '1 to 2 people' },
  { value: '3-4', label: '3 to 4 people' },
  { value: '5-6', label: '5 to 6 people' },
  { value: '7+', label: '7 or more' },
] as const;
export const HOUSEHOLD_SIZE_KEYS = keysOf(HOUSEHOLD_SIZES);

export const FARM_PRODUCE = [
  { value: 'crops', label: 'Crops' },
  { value: 'poultry', label: 'Poultry' },
  { value: 'eggs', label: 'Eggs' },
  { value: 'fish', label: 'Fish' },
  { value: 'goats', label: 'Goats' },
  { value: 'other_livestock', label: 'Other livestock' },
] as const;
export const FARM_PRODUCE_KEYS = keysOf(FARM_PRODUCE);

export const TRUCK_ACCESS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not_sure', label: 'Not sure' },
] as const;
export const TRUCK_ACCESS_KEYS = keysOf(TRUCK_ACCESS);

/** Where farms are likely to be first; anything else is "Another state" */
export const FARM_STATES = [
  'Ogun',
  'Oyo',
  'Lagos',
  'Osun',
  'Ondo',
  'Ekiti',
  'Kwara',
  'Another state',
] as const;

/**
 * Lagos areas for the buyer area dropdown. "Somewhere else" is saved as plain "Lagos", so the welcome
 * email still reads well ("homes in Lagos").
 */
export const LAGOS_AREAS: Options<string> = [
  ...[
    'Ajah',
    'Festac',
    'Gbagada',
    'Ikeja',
    'Ikorodu',
    'Ikoyi',
    'Lekki',
    'Magodo',
    'Maryland',
    'Ogba',
    'Surulere',
    'Victoria Island',
    'Yaba',
  ].map((a) => ({ value: a, label: a })),
  { value: 'Lagos', label: 'Somewhere else in Lagos' },
];

/** Which audiences are asked the buyer questions (spend and what they buy most) */
export const isBuyer = (role: WaitlistRole | undefined): role is 'business' | 'household' =>
  role === 'business' || role === 'household';
