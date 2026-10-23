import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AppCard from '@/components/AppCard';
import AppOrderItems from '@/components/AppOrderItems';
import AppOrderSummary from '@/components/AppOrderSummary';
import AppPageHeader from '@/components/AppPageHeader';
import AppRiderCard from '@/components/AppRiderCard';
import AppStatusPill from '@/components/AppStatusPill';
import AppTimeline from '@/components/AppTimeline';
import AppBackLink from '@/components/AppBackLink';
import AppDetailList from '@/components/AppDetailList';
import { adminOrderById, getOrder } from '@/lib/data/mock.data';
import { trackingSteps } from '@/lib/orders/tracking';
import { formatDate } from '@/lib/utils';
import AccountTypePill from '../../components/AccountTypePill';

export async function generateMetadata({
  params,
}: PageProps<'/admin/orders/[orderId]'>): Promise<Metadata> {
  return { title: `Order #${(await params).orderId}` };
}

/** Ops view of one order: progress, items, customer, rider and totals. */
export default async function AdminOrderPage({ params }: PageProps<'/admin/orders/[orderId]'>) {
  const { orderId } = await params;
  const summary = adminOrderById(orderId);
  const order = getOrder(orderId);
  if (!summary || !order) notFound();

  const { steps } = trackingSteps(order);
  const subtotalKobo = order.items.reduce((sum, i) => sum + i.lineTotalKobo, 0);
  // Business plan discounts show as the gap between items + delivery and what was charged
  const discountKobo = subtotalKobo + order.deliveryKobo - order.totalKobo;

  return (
    <div className="space-y-6">
      <AppBackLink href="/admin/orders">All orders</AppBackLink>
      <AppPageHeader
        title={<span className="num">#{order.id}</span>}
        badge={
          <p className="b2-r text-ts">
            {summary.customer} · Placed {formatDate(order.placedAt)}
          </p>
        }
        actions={<AppStatusPill status={order.status} />}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-6">
          <AppCard as="section" title="Progress">
            <AppTimeline steps={steps} size="md" />
          </AppCard>

          <AppOrderItems items={order.items} title="Items" />
        </div>

        <aside className="min-w-0 space-y-6 lg:sticky lg:top-22">
          <AppCard
            as="section"
            title="Customer"
            action={<AccountTypePill type={summary.accountType} />}
          >
            <AppDetailList
              items={[
                ['Name', summary.customer],
                ['Delivery to', order.address],
                ['Window', order.deliveryWindow],
              ]}
            />
          </AppCard>

          <AppRiderCard
            rider={order.rider}
            title="Rider"
            pendingText="Not assigned yet. A rider is assigned on the morning of delivery."
          />

          <AppOrderSummary
            title="Payment"
            subtotalKobo={subtotalKobo}
            deliveryKobo={order.deliveryKobo}
            discount={
              discountKobo > 0 ? { label: 'Discount', amountKobo: discountKobo } : undefined
            }
            totalKobo={order.totalKobo}
            className="lg:static"
          />
        </aside>
      </div>
    </div>
  );
}
