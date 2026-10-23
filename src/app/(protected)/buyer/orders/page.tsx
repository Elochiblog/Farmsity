import type { Metadata } from 'next';
import { ArrowRight, Package } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppList from '@/components/AppList';
import AppOrderRow from '@/components/AppOrderRow';
import AppPagination from '@/components/AppPagination';
import AppPageHeader from '@/components/AppPageHeader';
import AppSectionHeader from '@/components/AppSectionHeader';
import { getSession, isBusiness } from '@/lib/auth/session';
import { PAGE_SIZES } from '@/lib/constants';
import { businessOrders, buyerOrders } from '@/lib/data/mock.data';
import { pageSummary, paginate } from '@/lib/utils';
import type { OrderStatus } from '@/types/order.types';
import PlacedOrdersSection from './components/PlacedOrdersSection';

export const metadata: Metadata = { title: 'Orders' };

const DONE: OrderStatus[] = ['delivered', 'flagged', 'cancelled'];

export default async function OrdersPage({ searchParams }: PageProps<'/buyer/orders'>) {
  const { page } = await searchParams;
  // Each account type has its own history (the API will return the signed-in buyer's orders)
  const orders = isBusiness(await getSession()) ? businessOrders : buyerOrders;
  // Orders on the way stay short; past orders grow forever, so only they are paged
  const active = orders.filter((o) => !DONE.includes(o.status));
  const past = paginate(
    orders.filter((o) => DONE.includes(o.status)),
    Number(page) || 1,
    PAGE_SIZES.pastOrders,
  );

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
              <AppList>
                {active.map((o) => (
                  <AppOrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
                ))}
              </AppList>
            </section>
          )}
          {past.total > 0 && (
            <section id="past" className="scroll-mt-24 space-y-4">
              <AppSectionHeader
                eyebrow="Past orders"
                action={<p className="f1-r text-ts">{pageSummary(past, ['order', 'orders'])}</p>}
              />
              <AppList>
                {past.items.map((o) => (
                  <AppOrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
                ))}
              </AppList>
              <AppPagination
                page={past.page}
                pageCount={past.pageCount}
                hrefFor={(p) => `/buyer/orders${p > 1 ? `?page=${p}` : ''}#past`}
              />
            </section>
          )}
        </>
      )}
    </div>
  );
}
