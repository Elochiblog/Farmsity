'use client';

import { ArrowRight, Plus, RefreshCw } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import AppStatCard from '@/components/AppStatCard';
import { usePlan } from '@/lib/business/usePlan';
import { formatDays, nextDelivery, useUserStandingOrders } from '@/lib/business/useStandingOrders';
import { productById } from '@/lib/data/mock.data';
import { formatQuantity } from '@/lib/utils';
import type { BusinessPlanId } from '@/types/auth.types';

/** Dashboard KPI: number of active standing orders (live from the Standing Orders page). */
export function StandingOrdersStat({ userId }: { userId: string }) {
  const orders = useUserStandingOrders(userId);
  return (
    <AppStatCard
      icon={RefreshCw}
      label="Standing Orders"
      value={orders ? orders.filter((o) => o.active).length : '–'}
    />
  );
}

/** Dashboard banner: the next active standing order, or a prompt to set one up. */
export function StandingOrderBanner({
  userId,
  fallbackPlan,
}: {
  userId: string;
  fallbackPlan: BusinessPlanId;
}) {
  const plan = usePlan(userId, fallbackPlan);
  const orders = useUserStandingOrders(userId);
  if (!orders) return null;
  const active = orders.filter((o) => o.active);
  const first = active[0];

  if (!first) {
    return (
      <AppCalloutBanner
        icon={RefreshCw}
        tone="warm"
        title="Never run out before an event"
        description="Set up a standing order and we'll deliver the same items on the same days every week."
        action={
          <AppButton variant="secondary" href="/buyer/standing-orders" startIcon={<Plus />}>
            Set one up
          </AppButton>
        }
      />
    );
  }

  const items = first.lines
    .map((l) => {
      const p = productById(l.productId);
      return p ? `${formatQuantity(l.quantity, p.unit)} ${p.name}` : null;
    })
    .filter(Boolean)
    .join(' · ');
  const next = nextDelivery(first.days);

  return (
    <AppCalloutBanner
      icon={RefreshCw}
      tone="warm"
      title={`Standing order active · Every ${formatDays(first.days)}`}
      description={`${items}${next ? ` · Next: ${next}, ${plan.earliestWindow.split(' – ')[0]}` : ''}${
        active.length > 1 ? ` · +${active.length - 1} more` : ''
      }`}
      action={
        <AppButton variant="secondary" href="/buyer/standing-orders" endIcon={<ArrowRight />}>
          Manage
        </AppButton>
      }
    />
  );
}
