import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CircleCheck, Clock, Sprout, Star, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppPageHeader from '@/components/AppPageHeader';
import AppStatusPill from '@/components/AppStatusPill';
import AppTimeline, { type AppTimelineStep } from '@/components/AppTimeline';
import type { ResolvedOrder } from '@/lib/data/mock.data';
import { formatDate, formatNaira } from '@/lib/utils';
import type { OrderStatus } from '@/types/order.types';
import RiderCard from './RiderCard';

/** Index of the step in progress; 5 = all done. */
const STEP_FOR: Partial<Record<OrderStatus, number>> = {
  pending_payment: 0,
  confirmed: 1,
  farmer_accepted: 1,
  picked_up: 2,
  in_transit: 3,
  out_for_delivery: 3,
  delivered: 5,
  flagged: 5,
};
const CONFIRMABLE: OrderStatus[] = ['picked_up', 'in_transit', 'out_for_delivery'];

/** Order tracking layout — rendered by the server page (API/mock orders) and the browser-store fallback. */
export default function OrderTrackingView({ order }: { order: ResolvedOrder }) {
  const current = STEP_FOR[order.status] ?? 0;
  const labels: [string, string?][] = [
    ['Order Placed', formatDate(order.placedAt)],
    ['Farmer Harvesting', 'Picked the morning of delivery'],
    ['Rider Collecting'],
    ['In Transit', `ETA: ${order.deliveryWindow}`],
    ['Delivered'],
  ];
  const steps: AppTimelineStep[] = labels.map(([label, detail], i) => ({
    label,
    detail: i === current || i === 0 || (i === 1 && current === 1) ? detail : undefined,
    status: i < current ? 'done' : i === current ? 'current' : 'upcoming',
  }));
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
      <Link
        href="/buyer/orders"
        className="b2-m inline-flex items-center gap-2 text-ts transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All orders
      </Link>
      <AppPageHeader
        title="Order Tracking"
        badge={
          <p className="b2-r text-ts">
            <span className="num">#{order.id}</span> · Placed {formatDate(order.placedAt)}
          </p>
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

          <AppCard as="section" padding="none" className="order-5 overflow-hidden lg:order-none">
            <h2 className="b1-b border-b px-5 py-4 text-text sm:px-6">Order Items</h2>
            <ul className="divide-y">
              {order.items.map(({ product, quantity, lineTotalKobo }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 px-5 py-3.5 sm:gap-4 sm:px-6"
                >
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-primary-light">
                    {product.image && (
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/buyer/browse/${product.id}`}
                      className="b2-b block truncate text-text hover:text-primary"
                    >
                      {product.localName ? `${product.name} (${product.localName})` : product.name}
                    </Link>
                    <p className="f1-r text-ts">
                      × <span className="num">{quantity}</span> {product.unit}
                    </p>
                  </div>
                  <span className="num b1-b shrink-0 text-text">{formatNaira(lineTotalKobo)}</span>
                </li>
              ))}
            </ul>
          </AppCard>
        </div>

        <div className="contents lg:sticky lg:top-22 lg:flex lg:flex-col lg:gap-6">
          {order.rider && !delivered && (
            <RiderCard rider={order.rider} className="order-3 lg:order-none" />
          )}
          {!order.rider && !delivered && (
            <AppCard as="section" title="Your Rider" className="order-3 lg:order-none">
              <p className="b2-r flex items-start gap-2.5 text-ts">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />A rider is
                assigned on the morning of delivery. You&apos;ll be able to call or chat with them
                here.
              </p>
            </AppCard>
          )}

          <AppCard as="section" title="Summary" className="order-2 lg:order-none">
            <dl className="space-y-3">
              {[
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
              ].map(([label, value]) => (
                <div key={label as string} className="flex items-start justify-between gap-4">
                  <dt className="b2-r shrink-0 text-ts">{label}</dt>
                  <dd className="b2-b text-right text-text">{value}</dd>
                </div>
              ))}
            </dl>
            {canConfirm && (
              <AppButton
                size="lg"
                fullWidth
                href={`/buyer/orders/${order.id}/confirm`}
                className="mt-6"
              >
                Confirm Delivery
              </AppButton>
            )}
            {delivered && (
              <AppButton
                variant="secondary"
                size="lg"
                fullWidth
                href={`/buyer/orders/${order.id}/confirm`}
                startIcon={<Star />}
                className="mt-6"
              >
                Rate your items
              </AppButton>
            )}
          </AppCard>
        </div>
      </div>
    </div>
  );
}
