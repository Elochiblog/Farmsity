import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ArrowRight, Sparkles, Truck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppIconTile from '@/components/AppIconTile';
import AppSuccessState from '@/components/AppSuccessState';
import AppTimeline from '@/components/AppTimeline';
import { siteConfig } from '@/lib/config/site.config';
import { DELIVERY_WINDOWS } from '@/lib/constants';

export const metadata: Metadata = { title: 'Order confirmed' };

/** Window "9am – 11am" → harvest + pickup times that lead into it. */
function scheduleFor(deliveryWindow: string) {
  // Business express slot (Premium)
  if (deliveryWindow === '5am – 7am') return { harvest: '3am – 4:30am', pickup: '4:30am' };
  const i = Math.max(
    0,
    DELIVERY_WINDOWS.indexOf(deliveryWindow as (typeof DELIVERY_WINDOWS)[number]),
  );
  const harvest = ['4am – 6am', '5am – 7am', '7am – 9am', '10am – 12pm', '12pm – 2pm'][i];
  const pickup = ['6:30am', '7:30am', '9:30am', '12:30pm', '2:30pm'][i];
  return { harvest, pickup };
}

export default async function OrderConfirmedPage({
  searchParams,
}: PageProps<'/buyer/checkout/confirmed'>) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const order = one(sp.order);
  if (!order) redirect('/buyer/orders');
  const deliveryWindow = one(sp.window) ?? DELIVERY_WINDOWS[1];
  const address = one(sp.address);
  // Business bulk orders pass their lead time ("Tomorrow" / "In 2 days")
  const day = one(sp.day) === 'In 2 days' ? 'In 2 days' : 'Tomorrow';
  const { harvest, pickup } = scheduleFor(deliveryWindow);

  return (
    <AppSuccessState
      title="Order confirmed!"
      description={
        <p>
          Your order <span className="num font-bold text-text">#{order}</span> has been sent to the
          farmer. Produce will be harvested the morning of delivery and brought to you in your
          chosen window.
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
          <AppButton variant="link" href="/buyer/planner" startIcon={<Sparkles />}>
            Plan next week with AI Planner
          </AppButton>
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
              Delivery {day.toLowerCase()} · {deliveryWindow}
            </p>
            {address && <p className="f1-r truncate text-ts">{address}</p>}
          </div>
        </div>
        <AppTimeline
          className="mt-5"
          steps={[
            { label: 'Farmer notified', time: 'Just now', status: 'done' },
            { label: 'Harvest window', time: `${day} ${harvest}`, status: 'upcoming' },
            {
              label: `Pickup by ${siteConfig.name} rider`,
              time: `${day} ${pickup}`,
              status: 'upcoming',
            },
            { label: 'Delivery', time: `${day} ${deliveryWindow}`, status: 'upcoming' },
          ]}
        />
      </section>
    </AppSuccessState>
  );
}
