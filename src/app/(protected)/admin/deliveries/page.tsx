import type { Metadata } from 'next';
import { Clock } from 'lucide-react';
import AppList from '@/components/AppList';
import AppNote from '@/components/AppNote';
import AppPill, { type AppPillTone } from '@/components/AppPill';
import AppTable from '@/components/AppTable';
import { deliveryRuns } from '@/lib/data/mock.data';
import { buyerWeek } from '@/lib/delivery/schedule';
import { DELIVERY_ZONES } from '@/lib/delivery/zones';
import AppPageHeader from '@/components/AppPageHeader';

export const metadata: Metadata = { title: 'Deliveries' };

/** Where a delivery day is, from the tracker stage (0–5 steps done). */
const STATUS: { label: string; tone: AppPillTone }[] = [
  { label: 'Taking orders', tone: 'neutral' },
  { label: 'Harvesting', tone: 'gold' },
  { label: 'Packing', tone: 'gold' },
  { label: 'Packed', tone: 'info' },
  { label: 'On the way', tone: 'info' },
  { label: 'Delivered', tone: 'success' },
];

const tile = 'rounded-card border bg-white p-4 sm:p-5';

/**
 * Ops view of the next delivery day: van runs per zone, stops, weight, rider and where the day
 * is (from the same schedule buyers and farmers see). Dates are worked out on the server.
 */
export default function DeliveriesPage() {
  const week = buyerWeek();
  const { next } = week;
  const status = STATUS[Math.min(next.stage, STATUS.length - 1)];
  const runs = deliveryRuns.map((r) => ({
    ...r,
    hours: DELIVERY_ZONES.find((z) => z.name === r.zone)?.hours ?? '',
  }));
  const totals = runs.reduce(
    (t, r) => ({
      vans: t.vans + r.vans,
      stops: t.stops + r.kitchens + r.homes,
      kitchens: t.kitchens + r.kitchens,
      kg: t.kg + r.kg,
    }),
    { vans: 0, stops: 0, kitchens: 0, kg: 0 },
  );
  const tiles = [
    { label: 'Stops', value: totals.stops, hint: `${totals.kitchens} kitchens` },
    { label: 'Vans', value: totals.vans, hint: `${runs.length} zones` },
    {
      label: 'Weight',
      value: `${totals.kg.toLocaleString('en-NG')} kg`,
      hint: 'From cluster points',
    },
    {
      label: 'Status',
      value: status.label,
      hint: next.stage < next.steps.length ? `Next: ${next.steps[next.stage]}` : 'All stops done',
    },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Deliveries"
        subtitle={`${next.long} · vans leave the cluster points at 5am`}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className={tile}>
            <p className="b2-r text-ts sm:text-base">{t.label}</p>
            <p className="num mt-1.5 text-2xl leading-tight font-bold text-text sm:text-3xl">
              {t.value}
            </p>
            <p className="f1-r mt-1.5 text-ts sm:text-sm">{t.hint}</p>
          </div>
        ))}
      </div>

      <AppNote tone="gold" icon={Clock}>
        Orders for {week.open.long} close {week.open.cutoff.short} ({week.open.cutoff.left} left).
      </AppNote>

      <AppTable
        caption={`Van runs for ${next.long}`}
        rows={runs}
        rowKey={(r) => r.zone}
        stackBelow="lg"
        cards={
          <AppList>
            {runs.map((r) => (
              <li key={r.zone} className="space-y-1.5 p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="b2-b text-text">{r.zone}</p>
                  <AppPill tone={status.tone}>{status.label}</AppPill>
                </div>
                <p className="f1-r text-ts">
                  {r.hours} · {r.vans} {r.vans === 1 ? 'van' : 'vans'} · {r.kitchens + r.homes}{' '}
                  stops · <span className="num">{r.kg} kg</span> · {r.rider}
                </p>
              </li>
            ))}
          </AppList>
        }
        columns={[
          {
            header: 'Zone',
            cell: (r) => (
              <>
                <p className="b2-b text-text">{r.zone}</p>
                <p className="f1-r text-ts">From {r.clusterPoints}</p>
              </>
            ),
          },
          { header: 'Window', className: 'whitespace-nowrap text-text', cell: (r) => r.hours },
          { header: 'Vans', className: 'num text-text', cell: (r) => r.vans },
          {
            header: 'Stops',
            className: 'text-text',
            cell: (r) => (
              <>
                <span className="num">{r.kitchens + r.homes}</span>
                <span className="f1-r block text-ts">
                  {r.kitchens} kitchens · {r.homes} homes
                </span>
              </>
            ),
          },
          {
            header: 'Weight',
            className: 'num whitespace-nowrap text-text',
            cell: (r) => `${r.kg} kg`,
          },
          { header: 'Rider', className: 'text-text', cell: (r) => r.rider },
          {
            header: 'Status',
            cell: () => <AppPill tone={status.tone}>{status.label}</AppPill>,
          },
        ]}
      />
    </div>
  );
}
