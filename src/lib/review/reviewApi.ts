import type { WaitlistEntry } from '@/lib/api/admin.api';
import type { BuyerSignupBody } from '@/lib/api/auth.api';
import { ApiError } from '@/lib/api/client';
import { demoUser } from '@/lib/auth/demoUsers';
import { REVIEW_ACCOUNT_COOKIE } from './review.config';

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

/**
 * Stands in for farmsity-api on the review copy: every `api()` call lands here and nothing leaves
 * the browser. Calls without a case (log out, change password…) simply succeed.
 */
export async function reviewApi(path: string, json: unknown): Promise<unknown> {
  await new Promise((resolve) => setTimeout(resolve, 400)); // long enough to see loading states
  switch (path) {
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
