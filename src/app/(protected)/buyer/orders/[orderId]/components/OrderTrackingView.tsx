import { CircleCheck, Scale, Sprout, Star, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppOrderItems from '@/components/AppOrderItems';
import AppPageHeader from '@/components/AppPageHeader';
import AppRiderCard from '@/components/AppRiderCard';
import AppStatusPill from '@/components/AppStatusPill';
import AppTimeline from '@/components/AppTimeline';
import AppBackLink from '@/components/AppBackLink';
import AppDetailList from '@/components/AppDetailList';
import type { ResolvedOrder } from '@/lib/data/mock.data';
import { trackingSteps } from '@/lib/orders/tracking';
import { formatDate, formatNaira } from '@/lib/utils';
import type { OrderStatus } from '@/types/order.types';

const CONFIRMABLE: OrderStatus[] = ['picked_up', 'in_transit', 'out_for_delivery'];

/** Order tracking layout — rendered by the server page (API/mock orders) and the browser-store fallback. */
export default function OrderTrackingView({
  order,
  business = false,
}: {
  order: ResolvedOrder;
  /** Kitchens check deliveries line by line (receiving check) instead of rating items */
  business?: boolean;
}) {
  const { current, steps } = trackingSteps(order);
  const delivered = order.status === 'delivered' || order.status === 'flagged';
  const canConfirm = CONFIRMABLE.includes(order.status);
  const enRoute = current >= 2 && !delivered;
  const panel = delivered
    ? { icon: CircleCheck, title: 'Delivered', body: order.address }
    : enRoute
      ? { icon: Truck, title: 'Rider en route', body: `Estimated arrival: ${order.deliveryWindow}` }
      : {
          icon: Sprout,
          title: 'Harvest scheduled',
          body: `Your farmer picks on the morning of delivery · arriving ${order.deliveryWindow}`,
        };
  const PanelIcon = panel.icon;

  return (
    <div className="space-y-6">
      <AppBackLink href="/buyer/orders">All orders</AppBackLink>
      <AppPageHeader
        title="Track order"
        subtitle={
          <>
            <span className="num">#{order.id}</span> · Placed {formatDate(order.placedAt)}
          </>
        }
      />

      {/* Phones: steps → summary (main action) → rider → map → items. lg: two columns. */}
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="contents lg:flex lg:flex-col lg:gap-6">
          <AppCard as="section" className="order-1 lg:order-none">
            <h2 className="sr-only">Progress</h2>
            <AppTimeline steps={steps} size="md" />
          </AppCard>

          <section
            aria-label="Delivery status"
            className="order-4 flex min-h-48 flex-col items-center justify-center gap-2 rounded-card border border-cream-stroke bg-cream px-6 py-10 text-center lg:order-none lg:min-h-64"
          >
            <PanelIcon className="size-10 text-primary" aria-hidden />
            <p className="b1-b mt-2 text-text">{panel.title}</p>
            <p className="b2-r text-ts">{panel.body}</p>
            {/* TODO: live rider location map (Google Maps / Mapbox) once rider GPS is available */}
          </section>

          <AppOrderItems
            items={order.items}
            productHref={(id) => `/buyer/browse/${id}`}
            className="order-5 lg:order-none"
          />
        </div>

        <div className="contents lg:sticky lg:top-22 lg:flex lg:flex-col lg:gap-6">
          {!delivered && (
            <AppRiderCard
              rider={order.rider}
              pendingText="A rider is assigned on the morning of delivery. You'll be able to call or chat with them here."
              className="order-3 lg:order-none"
            />
          )}

          <AppCard as="section" title="Summary" className="order-2 lg:order-none">
            <AppDetailList
              items={[
                [
                  'Order ID',
                  <span key="id" className="num">
                    #{order.id}
                  </span>,
                ],
                ['Status', <AppStatusPill key="st" status={order.status} />],
                [
                  'Total',
                  <span key="t" className="num">
                    {formatNaira(order.totalKobo)}
                  </span>,
                ],
                ['Delivery', order.address],
              ]}
            />
            {canConfirm && (
              <AppButton
                size="lg"
                fullWidth
                href={`/buyer/orders/${order.id}/confirm`}
                className="mt-6"
              >
                {business ? 'Start receiving check' : 'Confirm Delivery'}
              </AppButton>
            )}
            {delivered && (
              <AppButton
                variant="secondary"
                size="lg"
                fullWidth
                href={`/buyer/orders/${order.id}/confirm`}
                startIcon={business ? <Scale /> : <Star />}
                className="mt-6"
              >
                {business ? 'Receiving check' : 'Rate your items'}
              </AppButton>
            )}
          </AppCard>
        </div>
      </div>
    </div>
  );
}
