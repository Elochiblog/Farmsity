'use client';

import { ArrowRight, Bell, Inbox, MapPin, WalletCards } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppEmptyState from '@/components/AppEmptyState';
import AppNote from '@/components/AppNote';
import AppPill from '@/components/AppPill';
import AppStatCard from '@/components/AppStatCard';
import type { FarmerWeek } from '@/lib/delivery/schedule';
import { afterCommission, dropOffLoad, requestValue } from '@/lib/farmer/money';
import { useFarmerRequests } from '@/lib/farmer/useFarmerOrders';
import { payoutLabel, usePayoutAccount } from '@/lib/farmer/usePayoutAccount';
import { formatNaira, formatQuantity } from '@/lib/utils';
import FarmerPageHeader from './FarmerPageHeader';
import MoneyBreakdown from './MoneyBreakdown';
import RequestRow from './RequestRow';

/**
 * Today for a verified farmer. Desktop: four figures + the requests waiting for an answer.
 * Phones: a "new requests" banner, what to bring to the next drop-off, and this week's money.
 */
export default function FarmerToday({
  userId,
  name,
  week,
  greeting,
  clusterPoint,
}: {
  userId: string;
  name: string;
  week: FarmerWeek;
  greeting: string;
  clusterPoint: string;
}) {
  const { fresh, accepted } = useFarmerRequests();
  const load = dropOffLoad(accepted);
  const acceptedKobo = accepted.reduce((sum, r) => sum + requestValue(r), 0);
  const payout = usePayoutAccount(userId);
  const dropOffWhen = week.dropOff.isToday
    ? `today by ${week.dropOff.time}`
    : `${week.dropOff.weekday} by ${week.dropOff.time}`;

  return (
    <div className="space-y-6 lg:space-y-8">
      <FarmerPageHeader
        title={`${greeting}, ${name}`}
        subtitle={
          <span className="hidden lg:inline">
            {week.today} · drop-off {dropOffWhen} at {clusterPoint}
          </span>
        }
      />

      {/* ── Desktop ─────────────────────────────────────────── */}
      <div className="hidden gap-5 lg:grid lg:grid-cols-2 xl:grid-cols-4">
        <AppStatCard
          caps
          label="New order requests"
          value={fresh.length}
          hint={fresh.length ? `Reply by ${week.replyBy.relative}` : 'All answered'}
        />
        <AppStatCard
          caps
          label={week.dropOff.isToday ? 'Drop-off today' : 'Next drop-off'}
          value={`${load.kg} kg`}
          hint={`${clusterPoint}, ${week.dropOff.isToday ? `by ${week.dropOff.time}` : week.dropOff.short}`}
        />
        <AppStatCard
          caps
          label="This week"
          value={formatNaira(afterCommission(acceptedKobo))}
          hint="After commission"
        />
        <AppStatCard
          caps
          label="Next payout"
          value={formatNaira(afterCommission(acceptedKobo))}
          hint="Within 24 hours of delivery"
        />
      </div>

      <section
        aria-labelledby="order-requests"
        className="hidden overflow-hidden rounded-card border bg-surface lg:block"
      >
        <h2 id="order-requests" className="b1-b border-b px-8 py-6 text-xl text-text">
          Order requests
        </h2>
        {fresh.length ? (
          <ul className="divide-y">
            {fresh.map((r) => (
              <li key={r.id}>
                <RequestRow request={r} weekday={week.delivery.weekday} />
              </li>
            ))}
          </ul>
        ) : (
          <AppEmptyState
            icon={Inbox}
            title="No new requests right now"
            description="We'll text you and send a WhatsApp message the moment a kitchen orders your produce."
            action={
              <AppButton variant="outline" href="/farmer/orders?tab=accepted">
                See accepted orders
              </AppButton>
            }
          />
        )}
      </section>

      {/* ── Phones ──────────────────────────────────────────── */}
      <div className="space-y-5 lg:hidden">
        {fresh.length > 0 && (
          <section className="rounded-card bg-primary p-5 text-white sm:p-6">
            <h2 className="h5-b flex items-center gap-2.5">
              <Bell className="size-5 shrink-0" aria-hidden />
              {fresh.length} new order {fresh.length === 1 ? 'request' : 'requests'}
            </h2>
            <p className="b1-r mt-2 text-white/90">Respond by {week.replyBy.short}</p>
            <AppButton
              variant="gold"
              size="lg"
              href="/farmer/orders"
              endIcon={<ArrowRight />}
              className="mt-4 rounded-xl"
            >
              See requests
            </AppButton>
          </section>
        )}

        <AppCard
          as="section"
          title={<span className="b1-b text-lg">Next drop-off</span>}
          action={
            <AppPill tone="info" className="px-3 py-1 text-sm">
              {week.dropOff.short}
            </AppPill>
          }
          className="shadow-none"
        >
          <p className="b1-r flex items-start gap-2.5 text-text">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            {clusterPoint}
          </p>
          {load.items.length ? (
            <>
              <ul className="mt-4 divide-y border-t">
                {load.items.map((i) => (
                  <li key={i.name} className="flex items-baseline justify-between gap-3 py-3.5">
                    <span className="b1-m text-text">{i.name}</span>
                    <span className="b2-r text-right text-ts">
                      <span className="num">{formatQuantity(i.quantity, i.unit)}</span> for{' '}
                      {i.kitchens} {i.kitchens === 1 ? 'kitchen' : 'kitchens'}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="b2-r border-t pt-3.5 text-ts">
                Harvest on {week.dropOff.weekday} morning. Our field agent weighs and checks it with
                you at {week.dropOff.time}.
              </p>
            </>
          ) : (
            <p className="b2-r mt-4 border-t pt-3.5 text-ts">
              Nothing to bring yet. Requests you accept are added here.
            </p>
          )}
        </AppCard>

        <AppCard
          as="section"
          title={<span className="b1-b text-lg">This week</span>}
          className="shadow-none"
        >
          <MoneyBreakdown
            orderKobo={acceptedKobo}
            orderLabel={
              <>
                Accepted orders (<span className="num">{accepted.length}</span>)
              </>
            }
          />
        </AppCard>

        {acceptedKobo > 0 &&
          (payout ? (
            <AppNote icon={WalletCards}>
              <span className="num">{formatNaira(afterCommission(acceptedKobo))}</span> will be paid
              to {payoutLabel(payout)} within 24 hours of the kitchen confirming delivery.
            </AppNote>
          ) : (
            <AppNote icon={WalletCards} tone="cream">
              Add your payout account in Settings so we can pay you after delivery.
            </AppNote>
          ))}
      </div>
    </div>
  );
}
