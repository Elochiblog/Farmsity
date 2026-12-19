import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ArrowRight, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppIconTile from '@/components/AppIconTile';
import AppSuccessState from '@/components/AppSuccessState';
import AppTimeline from '@/components/AppTimeline';
import { firstParam } from '@/lib/utils';

export const metadata: Metadata = { title: 'Order confirmed' };

export default async function OrderConfirmedPage({
  searchParams,
}: PageProps<'/buyer/checkout/confirmed'>) {
  const sp = await searchParams;
  const order = firstParam(sp.order);
  if (!order) redirect('/buyer/orders');
  const deliveryWindow = firstParam(sp.window);
  const address = firstParam(sp.address);
  // Bulk orders pass their lead time ("Tomorrow" / "In 2 days"); checkout passes the delivery
  // date ("Sat 12 Dec")
  const dayParam = firstParam(sp.day);
  const day = dayParam && dayParam.length <= 24 ? dayParam : 'Tomorrow';
  const when = /^(Tomorrow|In 2 days)$/.test(day) ? day.toLowerCase() : `on ${day}`;

  return (
    <AppSuccessState
      title="Order confirmed!"
      description={
        <p>
          Your order <span className="num font-bold text-text">#{order}</span> has been sent to the
          farm. It will be harvested to order, checked and brought to you in your area&rsquo;s
          delivery window.
        </p>
      }
      actions={
        <>
          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <AppButton size="lg" href={`/buyer/orders/${order}`} startIcon={<Truck />}>
              Track Order
            </AppButton>
            <AppButton variant="secondary" size="lg" href="/buyer/browse" endIcon={<ArrowRight />}>
              Continue Shopping
            </AppButton>
          </div>
        </>
      }
    >
      <section
        aria-label="Delivery progress"
        className="rounded-card border bg-surface p-5 text-left shadow-xs sm:p-6"
      >
        <div className="flex items-center gap-3">
          <AppIconTile icon={Truck} />
          <div className="min-w-0">
            <p className="b1-b text-text">
              Delivery {when}
              {deliveryWindow && ` · ${deliveryWindow}`}
            </p>
            {address && <p className="f1-r truncate text-ts">{address}</p>}
          </div>
        </div>
        <AppTimeline
          className="mt-5"
          steps={[
            { label: 'Farm notified', time: 'Just now', status: 'done' },
            { label: 'Harvested and checked', time: 'Before delivery day', status: 'upcoming' },
            {
              label: 'Delivery',
              time: `${day} ${deliveryWindow ?? ''}`.trim(),
              status: 'upcoming',
            },
          ]}
        />
      </section>
    </AppSuccessState>
  );
}
