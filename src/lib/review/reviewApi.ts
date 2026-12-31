import type { WaitlistEntry } from '@/lib/api/admin.api';
import type { BuyerSignupBody } from '@/lib/api/auth.api';
import { ApiError } from '@/lib/api/client';
import { demoUser } from '@/lib/auth/demoUsers';
import { REVIEW_ACCOUNT_COOKIE } from './review.config';
import type { AdminPricing, RateChange, RateKey } from '@/lib/api/pricing.api';

/** Made-up answers to the waitlist's questions, per sample sign-up (see lib/waitlist/options.ts). */
const answers: Partial<WaitlistEntry>[] = [
  {
    householdSize: '3-4',
    spendPeriod: 'week',
    spendBand: '10000-25000',
    buysMost: ['tomatoes', 'yam', 'fish'],
  },
  {
    businessType: 'caterer',
    contactRole: 'owner',
    branches: 1,
    buyFrequency: 'few_times_week',
    spendPeriod: 'month',
    spendBand: '1200000-4000000',
    buysMost: ['tomatoes', 'peppers', 'chicken', 'goat_meat'],
  },
  {
    farmName: 'Sample Farm Ikenne',
    farmState: 'Ogun',
    grows: ['crops', 'poultry'],
    weeklyHarvest: 'About 20 baskets of tomatoes',
    truckAccess: 'yes',
  },
  {
    householdSize: '5-6',
    spendPeriod: 'month',
    spendBand: '40000-100000',
    buysMost: ['eggs', 'plantain'],
  },
  { farmName: 'Sample Fish Farm', farmState: 'Oyo', grows: ['fish'], truckAccess: 'not_sure' },
  {
    businessType: 'restaurant',
    contactRole: 'chef',
    branches: 3,
    buyFrequency: 'daily',
    spendPeriod: 'week',
    spendBand: '300000-1000000',
    buysMost: ['tomatoes', 'onions', 'leafy_greens', 'chicken', 'fish'],
  },
  {},
];

/** Made-up waitlist sign-ups for the review copy's console. */
const waitlist: WaitlistEntry[] = (
  [
    ['Adaeze', 'household', 'Lekki', 'instagram', 1, undefined],
    ['Caroline', 'business', 'Ikeja', 'instagram', 2, 'Mama Caro Catering'],
    ['Segun', 'farmer', 'Ikenne', undefined, 3, undefined],
    ['Tunde', 'household', 'Surulere', 'whatsapp', 5, undefined],
    ['Halima', 'farmer', 'Iseyin', 'facebook', 8, undefined],
    ['Emeka', 'business', 'Victoria Island', undefined, 9, 'Sample Grill House'],
    // Joined before the questions were added: no answers
    ['Bola', 'household', 'Yaba', 'tiktok', 13, undefined],
  ] as const
).map(([firstName, role, area, utmSource, daysAgo, businessName], i) => ({
  id: `w_${i + 1}`,
  firstName,
  email: `${firstName.toLowerCase()}@example.com`,
  role,
  area,
  businessName,
  phone: role === 'household' && i % 2 ? undefined : `+23480000000${10 + i}`,
  whatsappOptIn: i % 2 === 0,
  heardFrom: i === 6 ? undefined : (utmSource ?? (i === 3 ? 'friend' : 'farmsity_team')),
  buysMost: [],
  grows: [],
  ...answers[i],
  referralCode: `sample${i + 1}`,
  referredBy: i === 3 ? 'Adaeze' : undefined,
  referrals: i === 0 ? 1 : 0,
  utmSource,
  joinedAt: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
}));

/** Fees & pricing on the review copy: changes live in memory until the page is reloaded. */
const REVIEW_RATES: AdminPricing['rates'] = (
  [
    ['serviceFeeBps', 'Service fee (on produce)', 'bps', 'buyer', 800, 0, 3000],
    ['vatBps', 'VAT (on service fee and delivery)', 'bps', 'buyer', 750, 0, 2500],
    [
      'zoneLekkiViFeeKobo',
      'Delivery: Lekki to Victoria Island',
      'kobo',
      'buyer',
      600_000,
      0,
      5_000_000,
    ],
    ['zoneIkejaFeeKobo', 'Delivery: Ikeja', 'kobo', 'buyer', 450_000, 0, 5_000_000],
    ['bulkSurchargeKobo', 'Bulk delivery charge', 'kobo', 'buyer', 200_000, 0, 5_000_000],
    ['bulkMinKg', 'Bulk charge applies from', 'kg', 'buyer', 50, 1, 1000],
    ['homeMinBasketKobo', 'Household minimum basket', 'kobo', 'buyer', 2_000_000, 0, 50_000_000],
    ['commissionBps', 'Farmer commission', 'bps', 'farmer', 500, 0, 3000],
  ] as const
).map(([key, label, unit, side, value, min, max]) => ({
  key,
  label,
  unit,
  side,
  value,
  defaultValue: value,
  min,
  max,
}));
const reviewChanges: RateChange[] = [];
const REVIEW_OPS = { id: 'review', name: 'Farmsity Ops' };

function reviewPricing(): AdminPricing {
  return {
    rates: REVIEW_RATES.map((r) => ({
      ...r,
      scheduled: reviewChanges.find((c) => c.key === r.key && c.status === 'scheduled'),
    })),
    changes: [...reviewChanges].reverse(),
    farmerNoticeDays: 30,
  };
}

function reviewChange(body: { key: RateKey; value: number; reason: string }): RateChange {
  const rate = REVIEW_RATES.find((r) => r.key === body.key)!;
  if (reviewChanges.some((c) => c.key === body.key && c.status === 'scheduled'))
    throw new ApiError('A change to this rate is already scheduled. Cancel it first.', 409);
  if (body.value === rate.value) throw new ApiError('That is already the current value.', 400);
  const farmer = rate.side === 'farmer';
  const change: RateChange = {
    id: `review-${reviewChanges.length + 1}`,
    key: body.key,
    label: rate.label,
    oldValue: rate.value,
    newValue: body.value,
    reason: body.reason,
    effectiveFrom: new Date(Date.now() + (farmer ? 30 * 86_400_000 : 0)).toISOString(),
    status: farmer ? 'scheduled' : 'applied',
    changedBy: REVIEW_OPS,
    createdAt: new Date().toISOString(),
  };
  if (!farmer) rate.value = body.value;
  reviewChanges.push(change);
  return change;
}

/**
 * Stands in for farmsity-api on the review copy: every `api()` call lands here and nothing leaves
 * the browser. Calls without a case (log out, change password…) simply succeed.
 */
export async function reviewApi(path: string, json: unknown): Promise<unknown> {
  await new Promise((resolve) => setTimeout(resolve, 400)); // long enough to see loading states
  const cancel = path.match(/^\/admin\/pricing\/changes\/(.+)\/cancel$/);
  if (cancel) {
    const change = reviewChanges.find((c) => c.id === cancel[1] && c.status === 'scheduled');
    if (!change)
      throw new ApiError('Only a change that has not taken effect yet can be cancelled.', 409);
    Object.assign(change, {
      status: 'cancelled',
      cancelledAt: new Date().toISOString(),
      cancelledBy: REVIEW_OPS,
    });
    return change;
  }
  switch (path) {
    case '/admin/pricing':
      return reviewPricing();
    case '/admin/pricing/changes':
      return reviewChange(json as { key: RateKey; value: number; reason: string });
    case '/pricing':
      return {
        rates: Object.fromEntries(REVIEW_RATES.map((r) => [r.key, r.value])),
        asOf: new Date().toISOString(),
      };
    case '/waitlist':
      return { alreadyJoined: false, referralCode: 'sample01' };
    case '/admin/waitlist':
      return { entries: waitlist };
    case '/admin/users':
      // "Signed out": the Users page then lists its sample accounts (see lib/admin/useUsers)
      throw new ApiError('Sample accounts only', 401);
    case '/auth/email/available':
      return { available: true };
    case '/auth/login':
      throw new ApiError(
        'Sign-in is off on the review copy. Use "All pages" to open any dashboard.',
        400,
      );
    case '/auth/password/forgot':
      return { message: 'ok' };
    case '/auth/signup/buyer': {
      const account = (json as BuyerSignupBody).accountType;
      document.cookie = `${REVIEW_ACCOUNT_COOKIE}=${account}; path=/; samesite=lax`;
      return { user: demoUser('/buyer', account) };
    }
    case '/auth/signup/farmer':
      return { user: demoUser('/farmer') };
    case '/auth/password/reset':
      return { user: demoUser('/buyer') };
    default:
      return undefined;
  }
}
