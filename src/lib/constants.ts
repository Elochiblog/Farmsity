/** Delivery time slots offered at checkout. */
export const DELIVERY_WINDOWS = [
  '7am – 9am',
  '9am – 11am',
  '11am – 1pm',
  '2pm – 4pm',
  '4pm – 6pm',
] as const;
/** Delivery pricing (How It Works promise): flat ₦800 under ₦10k, free from ₦10k. */
export const DELIVERY_FEE_KOBO = 80_000;
export const FREE_DELIVERY_MIN_KOBO = 1_000_000;

/** Auth cookies, set by the API (farmsity-api/src/auth/auth.cookies.ts) */
export const ROLE_COOKIE = 'fs-role';
export const SESSION_COOKIE = 'fs-session';
/** Request header src/proxy.ts adds: the dashboard path asked for (sign-in returns there) */
export const PATH_HEADER = 'x-farmsity-path';
/** Request headers src/proxy.ts adds to /api calls it forwards: the visitor's IP, and the shared
 *  secret that tells farmsity-api to trust it (for per-visitor rate limits) */
export const CLIENT_IP_HEADER = 'x-farmsity-client-ip';
export const PROXY_SECRET_HEADER = 'x-farmsity-proxy-secret';

/**
 * Farmer sign-up crop list, searchable (local names in brackets so "rodo" or "ewedu" match).
 * Not exhaustive: farmers can add anything that's missing.
 */
export const FARM_PRODUCE_GROUPS = [
  {
    label: 'Vegetables',
    options: [
      'Tomatoes',
      'Tatashe (Red bell pepper)',
      'Scotch bonnet (Rodo)',
      'Onions',
      'Okra',
      'Garden egg',
      'Cucumber',
      'Carrots',
      'Cabbage',
      'Lettuce',
    ],
  },
  {
    label: 'Leafy greens',
    options: [
      'Ugu (Fluted pumpkin)',
      'Efo tete (Spinach)',
      'Bitter leaf',
      'Waterleaf',
      'Scent leaf (Efirin)',
      'Ewedu (Jute leaf)',
    ],
  },
  {
    label: 'Tubers & roots',
    options: ['Yam', 'Cassava', 'Cocoyam', 'Sweet potato', 'Irish potato', 'Ginger'],
  },
  {
    label: 'Grains & legumes',
    options: ['Maize', 'Rice', 'Sorghum', 'Millet', 'Beans', 'Soybeans', 'Groundnut', 'Sesame'],
  },
  {
    label: 'Fruits',
    options: ['Plantain', 'Banana', 'Pineapple', 'Pawpaw', 'Watermelon', 'Orange', 'Mango'],
  },
  {
    label: 'Tree crops & seeds',
    options: ['Cocoa', 'Cashew', 'Oil palm', 'Egusi (Melon seed)', 'Kola nut'],
  },
] as const;

/** Most a farmer picks at sign-up — their main crops, keeps the field tidy. */
export const MAX_FARM_PRODUCE = 10;

export const YEARS_FARMING = [
  'Less than 2 years',
  '2 – 5 years',
  '6 – 10 years',
  'More than 10 years',
] as const;

/** Payout banks, most used first (incl. the mobile banks many farmers use). */
export const NIGERIAN_BANKS = [
  'Access Bank',
  'First Bank of Nigeria',
  'Guaranty Trust Bank (GTB)',
  'United Bank for Africa (UBA)',
  'Zenith Bank',
  'Fidelity Bank',
  'First City Monument Bank (FCMB)',
  'Union Bank',
  'Sterling Bank',
  'Stanbic IBTC Bank',
  'Ecobank Nigeria',
  'Wema Bank',
  'Polaris Bank',
  'Keystone Bank',
  'Moniepoint MFB',
  'OPay',
  'PalmPay',
  'Kuda Bank',
] as const;

/** Business sign-up + Profile — what kind of food business. */
export const BUSINESS_TYPES = [
  'Restaurant',
  'Hotel',
  'Caterer',
  'Online food vendor',
  'Other',
] as const;

/**
 * One address field everywhere (sign-up, checkout, Profile): people type it the way they say it.
 * TODO: address autocomplete (e.g. Google Places) can add area + map pin without extra fields.
 */
export const ADDRESS_HINT = 'House number, street and area, e.g. 12 Admiralty Way, Lekki Phase 1.';
export const LANDMARK_HINT =
  'A nearby place that helps the rider find you, like a school or church.';

/**
 * Items per page for every paged list (one place to tune). History lists grow forever; lists of
 * things in progress (new orders, deliveries on the way) stay short and aren't paged.
 */
export const PAGE_SIZES = {
  adminOrders: 10,
  qualityFlags: 10,
  applicants: 10,
  verifiedFarmers: 6,
  pastOrders: 10,
  invoices: 12, // a year of monthly invoices
  payouts: 10,
  farmerHistory: 10,
  users: 20,
} as const;
