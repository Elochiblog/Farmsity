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

export const ACCOUNT_TYPE_COOKIE = 'fs-account-type';
export const ROLE_COOKIE = 'fs-role';
export const SESSION_COOKIE = 'fs-session';
