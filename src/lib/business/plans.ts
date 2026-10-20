import type { BusinessPlanId } from '@/types/auth.types';

export interface BusinessPlan {
  id: BusinessPlanId;
  name: string;
  /** Monthly price; 0 = free */
  priceKobo: number;
  features: readonly string[];
  /** Off bulk orders and standing orders (0.1 = 10%) */
  bulkDiscount: number;
  /** Days between ordering and delivery (0 = same day) */
  leadDays: number;
  /** Earliest delivery slot (Premium gets the 5am express slot) */
  earliestWindow: string;
  /** Pay monthly on invoice instead of per order */
  netThirty: boolean;
}

/** Business subscription plans (Figma "Choose Your Plan"). First 3 orders are free on any plan. */
export const BUSINESS_PLANS: readonly BusinessPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceKobo: 0,
    features: ['Up to ₦50k/month', 'Standard delivery', '48hr order lead time'],
    bulkDiscount: 0,
    leadDays: 2,
    earliestWindow: '7am – 9am',
    netThirty: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    priceKobo: 950_000,
    features: [
      'Up to ₦200k/month',
      'Priority delivery',
      '24hr order lead time',
      '5% bulk discount',
    ],
    bulkDiscount: 0.05,
    leadDays: 1,
    earliestWindow: '7am – 9am',
    netThirty: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    priceKobo: 2_400_000,
    features: [
      'Unlimited volume',
      '5am express delivery',
      'Same-day order lead time',
      '10% bulk discount',
      'Net-30 invoicing',
    ],
    bulkDiscount: 0.1,
    leadDays: 0,
    earliestWindow: '5am – 7am',
    netThirty: true,
  },
];

export const planById = (id: BusinessPlanId) => BUSINESS_PLANS.find((p) => p.id === id)!;

/** "Growth plan" */
export const planLabel = (id: BusinessPlanId) => `${planById(id).name} plan`;

/** Monthly spend options at sign-up, each mapped to the plan that covers it. */
export const MONTHLY_VOLUMES = [
  'Below ₦50,000',
  '₦50,000 – ₦200,000',
  '₦200,000 – ₦500,000',
  'Above ₦500,000',
] as const;
export type MonthlyVolume = (typeof MONTHLY_VOLUMES)[number];

export function recommendedPlan(volume: MonthlyVolume | '' | undefined): BusinessPlanId {
  if (volume === 'Below ₦50,000') return 'starter';
  if (volume === '₦50,000 – ₦200,000') return 'growth';
  return volume ? 'premium' : 'growth';
}

/** Bulk orders below this aren't accepted (Figma: "Minimum order ₦20,000"). */
export const BULK_MIN_KOBO = 2_000_000;

/** Business delivery slots: the 5am express slot first (Premium), then the standard windows. */
export const BUSINESS_WINDOWS = ['5am – 7am', '7am – 9am', '9am – 11am', '11am – 1pm'] as const;

/** Subtotal → discount + total for a plan. */
export function applyPlanDiscount(subtotalKobo: number, plan: BusinessPlanId) {
  const discountKobo = Math.round(subtotalKobo * planById(plan).bulkDiscount);
  return { subtotalKobo, discountKobo, totalKobo: subtotalKobo - discountKobo };
}

/** When an order placed now arrives: Starter's 48hr lead time → "In 2 days", else "Tomorrow". */
export const leadLabel = (plan: BusinessPlanId) =>
  planById(plan).leadDays >= 2 ? 'In 2 days' : 'Tomorrow';
