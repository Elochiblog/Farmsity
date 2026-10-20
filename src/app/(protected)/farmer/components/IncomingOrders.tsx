'use client';

import { Bell } from 'lucide-react';
import AppPill from '@/components/AppPill';
import { farmerIncomingOrders } from '@/lib/data/mock.data';
import { stageOf, useFarmerOrderStatus } from '@/lib/farmer/useFarmerOrders';
import IncomingOrderCard from './IncomingOrderCard';
import { useOrderActions } from './useOrderActions';

/** Dashboard: open orders (new first), with Accept / Mark ready. Declined ones drop off. */
export default function IncomingOrders({ limit = 3 }: { limit?: number }) {
  const { status, cardFor } = useOrderActions();
  const open = farmerIncomingOrders
    .filter((o) => stageOf(o, status) !== 'declined')
    .sort((a, b) => Number(stageOf(b, status) === 'new') - Number(stageOf(a, status) === 'new'))
    .slice(0, limit);

  return (
    <ul className="space-y-3">
      {open.map((o) => {
        const { key, ...card } = cardFor(o);
        return (
          <li key={key}>
            <IncomingOrderCard {...card} />
          </li>
        );
      })}
    </ul>
  );
}

/** Header pill: "2 new orders" (hidden when none). */
export function NewOrdersPill() {
  const status = useFarmerOrderStatus();
  const count = farmerIncomingOrders.filter((o) => stageOf(o, status) === 'new').length;
  if (count === 0) return null;
  return (
    <AppPill tone="secondary" caps icon={<Bell aria-hidden />}>
      {count} new {count === 1 ? 'order' : 'orders'}
    </AppPill>
  );
}
