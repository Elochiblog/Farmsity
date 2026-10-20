import type { Metadata } from 'next';
import { ArrowRight, Package } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppOrderList from '@/components/AppOrderList';
import AppOrderRow from '@/components/AppOrderRow';
import AppPageHeader from '@/components/AppPageHeader';
import AppSectionHeader from '@/components/AppSectionHeader';
import { getSession, isBusiness } from '@/lib/auth/session';
import { businessOrders, buyerOrders } from '@/lib/data/mock.data';
import type { OrderStatus } from '@/types/order.types';
import PlacedOrdersSection from './components/PlacedOrdersSection';

export const metadata: Metadata = { title: 'Orders' };

const DONE: OrderStatus[] = ['delivered', 'flagged', 'cancelled'];

export default async function OrdersPage() {
  // Each account type has its own history (the API will return the signed-in buyer's orders)
  const orders = isBusiness(await getSession()) ? businessOrders : buyerOrders;
  const active = orders.filter((o) => !DONE.includes(o.status));
  const past = orders.filter((o) => DONE.includes(o.status));

  return (
    <div className="space-y-8">
      <AppPageHeader
        title="Orders"
        badge={<p className="b2-r text-ts">Track deliveries and rate what you received.</p>}
        actions={
          <AppButton href="/buyer/browse" endIcon={<ArrowRight />}>
            Shop again
          </AppButton>
        }
      />

      {orders.length === 0 ? (
        <AppEmptyState
          icon={Package}
          title="No orders yet"
          description="When you place an order, you can track it here — from the farm to your door."
          action={
            <AppButton href="/buyer/browse" endIcon={<ArrowRight />}>
              Browse Produce
            </AppButton>
          }
        />
      ) : (
        <>
          <PlacedOrdersSection />
          {active.length > 0 && (
            <section className="space-y-4">
              <AppSectionHeader eyebrow="On the way" />
              <AppOrderList>
                {active.map((o) => (
                  <AppOrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
                ))}
              </AppOrderList>
            </section>
          )}
          {past.length > 0 && (
            <section className="space-y-4">
              <AppSectionHeader eyebrow="Past orders" />
              <AppOrderList>
                {past.map((o) => (
                  <AppOrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
                ))}
              </AppOrderList>
            </section>
          )}
        </>
      )}
    </div>
  );
}
