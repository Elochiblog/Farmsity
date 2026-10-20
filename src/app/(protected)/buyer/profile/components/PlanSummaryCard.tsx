'use client';

import { ArrowRight, Receipt } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { planLabel } from '@/lib/business/plans';
import { usePlan } from '@/lib/business/usePlan';
import { formatNaira } from '@/lib/utils';
import type { BusinessPlanId } from '@/types/auth.types';

/** Business: current plan at a glance; plan changes, payment method and invoices live in Billing. */
export default function PlanSummaryCard({
  userId,
  fallbackPlan,
}: {
  userId: string;
  fallbackPlan: BusinessPlanId;
}) {
  const plan = usePlan(userId, fallbackPlan);
  return (
    <section
      aria-label="Plan"
      className="space-y-3 rounded-card border border-cream-stroke bg-cream p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="b1-b flex items-center gap-2 text-text">
          <Receipt className="size-5 text-primary" aria-hidden /> Plan & billing
        </h2>
        <AppPill tone="gold" caps>
          {planLabel(plan.id)}
        </AppPill>
      </div>
      <p className="num h5-b text-text">
        {plan.priceKobo ? (
          <>
            {formatNaira(plan.priceKobo)} <span className="b2-r text-ts">/ month</span>
          </>
        ) : (
          'Free'
        )}
      </p>
      <p className="f1-r text-ts">
        {plan.netThirty ? 'Net-30 invoicing' : 'Pay per order'}
        {plan.bulkDiscount > 0 && ` · ${Math.round(plan.bulkDiscount * 100)}% bulk discount`}
      </p>
      <AppButton variant="outline" size="sm" href="/buyer/billing" endIcon={<ArrowRight />}>
        Manage in Billing
      </AppButton>
    </section>
  );
}
