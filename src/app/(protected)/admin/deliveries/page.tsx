import type { Metadata } from 'next';
import { Clock, Info } from 'lucide-react';
import AppList from '@/components/AppList';
import AppNote from '@/components/AppNote';
import AppPageHeader from '@/components/AppPageHeader';
import AppPill, { type AppPillTone } from '@/components/AppPill';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppTable from '@/components/AppTable';
import { deliveryPlan, farmers } from '@/lib/data/mock.data';
import { PICKUP_ROUTES, routeFor } from '@/lib/delivery/routes';
import { buyerWeek } from '@/lib/delivery/schedule';
import { DELIVERY_ZONES } from '@/lib/delivery/zones';
import { formatNaira } from '@/lib/utils';

export const metadata: Metadata = { title: 'Deliveries' };

/** Where a delivery day is, from the tracker stage (0–5 steps done). */
const STATUS: { label: string; tone: AppPillTone }[] = [
  { label: 'Taking orders', tone: 'neutral' },
  { label: 'Harvesting', tone: 'gold' },
  { label: 'Collecting', tone: 'gold' },
  { label: 'At the bay', tone: 'info' },
  { label: 'On the way', tone: 'info' },
  { label: 'Delivered', tone: 'success' },
];

const tile = 'rounded-card border bg-white p-4 sm:p-5';
const kg = (n: number) => `${n.toLocaleString('en-NG')} kg`;

/**
 * Ops view of the next delivery day, built around the route plan: trucks collect along each pickup
 * route, the harvest is sorted at the bay into van loads, each van drops in one launch zone, and
 * every week the partner's charges are checked against the delivery fees collected. Sample data.
 */
export default function DeliveriesPage() {
  const week = buyerWeek();
  const { next } = week;
  const status = STATUS[Math.min(next.stage, STATUS.length - 1)];

  const pickups = deliveryPlan.pickups.map((p) => {
    const route = PICKUP_ROUTES.find((r) => r.id === p.routeId)!;
    const farms = farmers.filter((f) => f.verified && routeFor(f.location)?.id === route.id);
    return { ...p, route, farms };
  });
  const vans = deliveryPlan.vans.map((v) => ({
    ...v,
    hours: DELIVERY_ZONES.find((z) => z.name === v.zone)?.hours ?? '',
  }));
  const recon = deliveryPlan.reconciliation.map((r) => ({
    ...r,
    diffKobo: r.feesKobo - r.partnerKobo,
  }));

  const collectedKg = pickups.reduce((t, p) => t + p.kg, 0);
  const stops = vans.reduce((t, v) => t + v.kitchens + v.homes, 0);
  const tiles = [
    {
      label: 'To collect',
      value: kg(collectedKg),
      hint: `${pickups.reduce((t, p) => t + p.farms.length, 0)} farms on ${pickups.length} routes`,
    },
    { label: 'Van loads', value: vans.length, hint: `${DELIVERY_ZONES.length} zones` },
    { label: 'Stops', value: stops, hint: `${vans.reduce((t, v) => t + v.kitchens, 0)} kitchens` },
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
        subtitle={`${next.long}: pickup routes, the sort at the bay and the vans to each zone`}
      />

      <AppNote tone="gold" icon={Info}>
        Sample plan until orders go live. Collection from farms follows the collection decision
        (M12); until then the times here are placeholders.
      </AppNote>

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

      <AppNote tone="cream" icon={Clock}>
        Orders for {week.open.long} close {week.open.cutoff.short} ({week.open.cutoff.left} left).
      </AppNote>

      <section className="space-y-4">
        <AppSectionHeader title="1. Pickup routes" />
        <AppTable
          caption="Pickup routes"
          rows={pickups}
          rowKey={(p) => p.routeId}
          stackBelow="lg"
          cards={
            <AppList>
              {pickups.map((p) => (
                <li key={p.routeId} className="space-y-1.5 p-4">
                  <p className="b2-b text-text">{p.route.name}</p>
                  <p className="f1-r text-ts">
                    {p.farms.map((f) => f.location.split(',')[0]).join(', ') || 'No farms yet'}
                  </p>
                  <p className="f1-r text-ts">
                    {p.truck} leaves {p.leaves} · <span className="num">{kg(p.kg)}</span> ·{' '}
                    {p.crates} crates
                  </p>
                </li>
              ))}
            </AppList>
          }
          columns={[
            {
              header: 'Route',
              cell: (p) => (
                <>
                  <p className="b2-b text-text">{p.route.name}</p>
                  <p className="f1-r text-ts">
                    {p.farms.length} {p.farms.length === 1 ? 'farm' : 'farms'}
                  </p>
                </>
              ),
            },
            {
              header: 'Towns',
              className: 'text-text',
              cell: (p) =>
                [...new Set(p.farms.map((f) => f.location.split(',')[0]))].join(', ') ||
                'No farms yet',
            },
            {
              header: 'Truck',
              className: 'whitespace-nowrap text-text',
              cell: (p) => `${p.truck}, leaves ${p.leaves}`,
            },
            { header: 'Crates', className: 'num text-text', cell: (p) => p.crates },
            {
              header: 'Weight',
              className: 'num whitespace-nowrap text-text',
              cell: (p) => kg(p.kg),
            },
          ]}
        />
      </section>

      <section className="space-y-4">
        <AppSectionHeader title="2. Van loads from the bay" />
        <AppTable
          caption={`Van loads for ${next.long}`}
          rows={vans}
          rowKey={(v) => v.id}
          stackBelow="lg"
          cards={
            <AppList>
              {vans.map((v) => (
                <li key={v.id} className="space-y-1.5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="b2-b text-text">
                      {v.id} · {v.zone}
                    </p>
                    <AppPill tone={status.tone}>{status.label}</AppPill>
                  </div>
                  <p className="f1-r text-ts">
                    {v.hours} · {v.kitchens + v.homes} drops ·{' '}
                    <span className="num">{kg(v.kg)}</span>
                  </p>
                </li>
              ))}
            </AppList>
          }
          columns={[
            { header: 'Van', className: 'b2-b text-text', cell: (v) => v.id },
            { header: 'Zone', className: 'text-text', cell: (v) => v.zone },
            { header: 'Window', className: 'whitespace-nowrap text-text', cell: (v) => v.hours },
            {
              header: 'Drops',
              className: 'text-text',
              cell: (v) => (
                <>
                  <span className="num">{v.kitchens + v.homes}</span>
                  <span className="f1-r block text-ts">
                    {v.kitchens} kitchens · {v.homes} homes
                  </span>
                </>
              ),
            },
            { header: 'Load', className: 'num whitespace-nowrap text-text', cell: (v) => kg(v.kg) },
            { header: 'Status', cell: () => <AppPill tone={status.tone}>{status.label}</AppPill> },
          ]}
        />
      </section>

      <section className="space-y-4">
        <AppSectionHeader title="3. Last week's reconciliation" />
        <AppTable
          caption="Delivery partner charges against delivery fees collected"
          rows={recon}
          rowKey={(r) => r.day}
          stackBelow="md"
          cards={
            <AppList>
              {recon.map((r) => (
                <li key={r.day} className="space-y-1.5 p-4">
                  <p className="b2-b text-text">{r.day}</p>
                  <p className="f1-r text-ts">
                    Fees {formatNaira(r.feesKobo)} · partner {formatNaira(r.partnerKobo)} ·{' '}
                    <span className={r.diffKobo < 0 ? 'text-error' : 'text-primary'}>
                      {r.diffKobo < 0 ? 'short ' : 'covered, '}
                      {formatNaira(Math.abs(r.diffKobo))}
                    </span>
                  </p>
                </li>
              ))}
            </AppList>
          }
          columns={[
            { header: 'Day', className: 'b2-b text-text', cell: (r) => r.day },
            { header: 'Deliveries', className: 'num text-text', cell: (r) => r.deliveries },
            { header: 'Vans', className: 'num text-text', cell: (r) => r.vans },
            {
              header: 'Fees collected',
              align: 'end',
              className: 'num text-text',
              cell: (r) => formatNaira(r.feesKobo),
            },
            {
              header: 'Partner charged',
              align: 'end',
              className: 'num text-text',
              cell: (r) => formatNaira(r.partnerKobo),
            },
            {
              header: 'Difference',
              align: 'end',
              cell: (r) => (
                <span className={`num b2-b ${r.diffKobo < 0 ? 'text-error' : 'text-primary'}`}>
                  {r.diffKobo < 0 ? '−' : '+'}
                  {formatNaira(Math.abs(r.diffKobo))}
                </span>
              ),
            },
          ]}
        />
      </section>
    </div>
  );
}
