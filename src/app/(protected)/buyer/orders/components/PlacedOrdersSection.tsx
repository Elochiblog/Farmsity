'use client';

import AppOrderList from '@/components/AppOrderList';
import AppOrderRow from '@/components/AppOrderRow';
import AppSectionHeader from '@/components/AppSectionHeader';
import { resolveOrder } from '@/lib/data/mock.data';
import { usePlacedOrders, usePlacedOrdersHydrated } from '@/lib/orders/usePlacedOrders';

/** Orders placed at checkout in this browser (TEMPORARY until the orders API exists). */
export default function PlacedOrdersSection() {
  const hydrated = usePlacedOrdersHydrated();
  const orders = usePlacedOrders((s) => s.orders);
  if (!hydrated || orders.length === 0) return null;

  return (
    <section className="space-y-4">
      <AppSectionHeader eyebrow="Just placed" />
      <AppOrderList>
        {orders.map((o) => (
          <AppOrderRow key={o.id} order={resolveOrder(o)} href={`/buyer/orders/${o.id}`} />
        ))}
      </AppOrderList>
    </section>
  );
}
