'use client';

import AppPill from '@/components/AppPill';
import { planLabel } from '@/lib/business/plans';
import { usePlan } from '@/lib/business/usePlan';
import type { BusinessPlanId } from '@/types/auth.types';

/** Gold "GROWTH PLAN" pill for business headings: the session plan, then the one chosen at sign-up / Billing. */
export default function AppPlanPill({
  userId,
  fallback,
}: {
  userId: string;
  fallback: BusinessPlanId;
}) {
  const plan = usePlan(userId, fallback);
  return (
    <AppPill tone="gold" caps>
      {planLabel(plan.id)}
    </AppPill>
  );
}
