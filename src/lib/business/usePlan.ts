'use client';

import { useProfileEdit } from '@/lib/profile/useProfileEdits';
import type { BusinessPlanId } from '@/types/auth.types';
import { planById } from './plans';

/**
 * The business's current plan: the one chosen at sign-up / in Billing, else the session's.
 * TEMPORARY: reads the browser profile store until the billing API returns the subscription.
 */
export function usePlan(userId: string, fallback: BusinessPlanId) {
  const id = useProfileEdit(userId)?.plan ?? fallback;
  return planById(id);
}
