'use client';

import { PAYOUT_FALLBACK } from '@/app/(protected)/farmer/settings/components/farmDefaults';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';

/** Short name for where money goes: "OPay ending 4417" (bank names shortened before brackets). */
export const payoutLabel = (p: { bank: string; last4: string }) =>
  `${p.bank.replace(/\s*\(.*\)/, '')} ending ${p.last4}`;

/**
 * The farmer's payout account. Sign-ups have none until after the farm visit (their profile has a
 * phone); the demo farmer falls back to the demo account.
 */
export function usePayoutAccount(userId: string) {
  const edit = useProfileEdit(userId);
  return edit?.payout ?? (edit?.phone ? undefined : PAYOUT_FALLBACK);
}
