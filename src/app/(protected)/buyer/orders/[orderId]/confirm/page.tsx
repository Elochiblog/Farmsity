import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AppPageHeader from '@/components/AppPageHeader';
import { getSession, isBusiness } from '@/lib/auth/session';
import { farmLabel, produceTitle } from '@/lib/catalogue/produce';
import { farmerById, getOrder } from '@/lib/data/mock.data';
import ConfirmDelivery from './ConfirmDelivery';
import ReceivingCheck from './ReceivingCheck';

export const metadata: Metadata = { title: 'Confirm your delivery' };

/** "Wed 8 Jul" from an ISO date */
const shortDay = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Africa/Lagos',
  }).format(new Date(iso));

/** Kitchens weigh each line (receiving check); homes rate each item. */
export default async function ConfirmDeliveryPage({
  params,
}: PageProps<'/buyer/orders/[orderId]/confirm'>) {
  const [{ orderId }, user] = await Promise.all([params, getSession()]);
  const order = getOrder(orderId);
  if (!order) notFound();

  if (isBusiness(user)) {
    // TODO(Phase 3): the rider app's hand-over time; demo orders fall back to the order date
    const at = new Date(order.deliveredAt ?? `${order.placedAt}T07:42:00+01:00`);
    const time = new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Africa/Lagos',
    })
      .format(at)
      .replace(' ', '')
      .toLowerCase();
    return (
      <div className="space-y-5 lg:space-y-8">
        <AppPageHeader
          title="Receiving check"
          subtitle={
            <span className="hidden lg:inline">
              Order <span className="num">#{order.id}</span> · {order.items.length} lines from{' '}
              {new Set(order.items.map((i) => i.product.farmerId)).size} farms
            </span>
          }
          backHref={`/buyer/orders/${order.id}`}
        />
        <ReceivingCheck
          orderId={order.id}
          deliveredLabel={`${shortDay(at.toISOString())}, ${time}`}
          photoTime={time}
          lines={order.items.map(({ product, quantity }) => ({
            id: product.id,
            name: produceTitle(product),
            farm: farmLabel(farmerById(product.farmerId)),
            unit: product.unit,
            priceKobo: product.priceKobo,
            ordered: quantity,
          }))}
        />
      </div>
    );
  }

  return (
    <ConfirmDelivery
      header={
        <AppPageHeader
          title="Confirm your delivery"
          subtitle={
            <>
              Order <span className="num">#{order.id}</span> · Rate each item so we can maintain
              farm quality.
            </>
          }
        />
      }
      items={order.items.map(({ product }) => ({
        id: product.id,
        name: produceTitle(product),
        image: product.image,
      }))}
    />
  );
}
