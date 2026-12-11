'use client';

import Link from 'next/link';
import { Check, CircleAlert, Clock, ShieldCheck, WalletCards } from 'lucide-react';
import AppNote from '@/components/AppNote';
import AppPill from '@/components/AppPill';
import AppStatCard from '@/components/AppStatCard';
import type { FarmerWeek } from '@/lib/delivery/schedule';
import { FARM_GATE_RATE, type PayoutRow, payoutRows } from '@/lib/farmer/money';
import { useFarmerRequests } from '@/lib/farmer/useFarmerOrders';
import { payoutLabel, usePayoutAccount } from '@/lib/farmer/usePayoutAccount';
import { formatNaira } from '@/lib/utils';
import FarmerPageHeader from '../../components/FarmerPageHeader';

function StatusPill({ row, long }: { row: PayoutRow; long?: boolean }) {
  if (row.status === 'paid')
    return (
      <AppPill tone="success" icon={long ? <Check aria-hidden /> : undefined} className="text-sm">
        Paid
      </AppPill>
    );
  if (row.status === 'pending')
    return (
      <AppPill tone="info" icon={long ? <Clock aria-hidden /> : undefined} className="text-sm">
        Pending
      </AppPill>
    );
  return (
    <AppPill
      tone="warning"
      icon={long ? <CircleAlert aria-hidden /> : undefined}
      className="text-sm whitespace-normal"
    >
      {long && row.holdReason ? `On hold: ${row.holdReason.toLowerCase()}` : 'On hold'}
    </AppPill>
  );
}

const collectionOf = (row: PayoutRow) =>
  row.farmGateCrates ? `Farm-gate, ${row.farmGateCrates} crates` : 'None (cluster point)';

/** "₦58,900", or "₦58,900 less collection" while the farm-gate rate isn't set. */
function Receive({ row }: { row: PayoutRow }) {
  return (
    <>
      {formatNaira(row.receiveKobo)}
      {row.farmGateCrates && !FARM_GATE_RATE && (
        <span className="block text-xs font-normal text-ts">less collection</span>
      )}
    </>
  );
}

/**
 * Payouts: what's paid, pending and held, and each delivery's breakdown. Desktop: figures and a
 * table. Phones: the month in one card, the payout account, and a card per payout.
 */
export default function PayoutsView({ userId, week }: { userId: string; week: FarmerWeek }) {
  const { accepted } = useFarmerRequests();
  const account = usePayoutAccount(userId);
  const rows = payoutRows(week, accepted);
  const sum = (status: PayoutRow['status'], thisMonth = false) =>
    rows
      .filter((r) => r.status === status && (!thisMonth || r.deliveryIso.startsWith(week.monthIso)))
      .reduce((s, r) => s + r.receiveKobo, 0);
  const held = rows.filter((r) => r.status === 'on_hold');
  const paidThisMonth = sum('paid', true);

  return (
    <div className="space-y-6 lg:space-y-8">
      <FarmerPageHeader
        title="Payouts"
        subtitle={
          <span className="hidden lg:inline">
            {account
              ? `Paid to ${payoutLabel(account)}`
              : 'Add a payout account in Settings to get paid'}
          </span>
        }
      />

      {/* ── Desktop ─────────────────────────────────────────── */}
      <div className="hidden space-y-8 lg:block">
        <AppNote icon={ShieldCheck}>
          Buyers pay upfront. We hold the money until delivery and pay you within 24 hours, with no
          payout fees.
        </AppNote>

        <div className="grid grid-cols-3 gap-5">
          <AppStatCard caps label="Paid this month" value={formatNaira(paidThisMonth)} />
          <AppStatCard
            caps
            label="Pending"
            value={formatNaira(sum('pending'))}
            hint={`${week.delivery.weekday} delivery`}
          />
          <AppStatCard
            caps
            label="On hold"
            value={formatNaira(sum('on_hold'))}
            hint={
              held.length
                ? `${held.length} open quality ${held.length === 1 ? 'report' : 'reports'}`
                : 'No open quality reports'
            }
          />
        </div>

        <div className="overflow-x-auto rounded-card border bg-surface">
          <table className="w-full min-w-[56rem] text-left">
            <caption className="sr-only">Payout history</caption>
            <thead className="b2-m bg-cream/50 text-ts">
              <tr>
                {[
                  'Delivery',
                  'Order value',
                  'Commission',
                  'Collection',
                  'You receive',
                  'Status',
                ].map((h) => (
                  <th key={h} scope="col" className="px-8 py-5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="b1-r text-text">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-8 py-5">{r.delivery}</td>
                  <td className="num px-8 py-5">{formatNaira(r.orderKobo)}</td>
                  <td className="num px-8 py-5">−{formatNaira(r.commissionKobo)}</td>
                  <td className="px-8 py-5">{collectionOf(r)}</td>
                  <td className="num px-8 py-5">
                    <Receive row={r} />
                  </td>
                  <td className="px-8 py-5">
                    <StatusPill row={r} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="b2-r text-ts">
          Farm-gate collection is optional and only shows when you book it. The rate per crate is
          set during onboarding.{' '}
          <Link href="/farmer/pricing" className="text-primary hover:underline">
            How pricing works
          </Link>
        </p>
      </div>

      {/* ── Phones ──────────────────────────────────────────── */}
      <div className="space-y-5 lg:hidden">
        <section aria-labelledby="month" className="rounded-card border bg-surface p-5">
          <h2 id="month" className="b1-b text-lg text-text">
            {week.month}
          </h2>
          <dl className="b1-r mt-3 space-y-2.5">
            {(
              [
                ['Paid to you', paidThisMonth, 'text-text'],
                ['Pending', sum('pending'), 'text-text'],
                ['On hold', sum('on_hold'), 'text-ts'],
              ] as const
            ).map(([label, kobo, tone]) => (
              <div key={label} className={`flex justify-between gap-4 ${tone}`}>
                <dt>{label}</dt>
                <dd className="num font-medium">{formatNaira(kobo)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-label="Payout account"
          className="flex items-center gap-3.5 rounded-card border bg-surface p-5"
        >
          <WalletCards className="size-6 shrink-0 text-primary" aria-hidden />
          <div className="min-w-0 flex-1">
            {account ? (
              <>
                <p className="b1-m text-text">{payoutLabel(account)}</p>
                <p className="b2-r text-ts">
                  {account.verified ? 'Name checked' : 'Checking name'}: {account.accountName}
                </p>
              </>
            ) : (
              <p className="b1-m text-text">No payout account yet</p>
            )}
          </div>
          <Link href="/farmer/settings#payout" className="b1-m text-primary hover:underline">
            {account ? 'Change' : 'Add'}
          </Link>
        </section>

        <AppNote icon={ShieldCheck} title="How your money is protected">
          <span className="text-text/80">
            Kitchens pay before we collect. We pay you within 24 hours of the kitchen confirming
            delivery, or 24 hours after delivery if they report no problem.
          </span>
        </AppNote>

        <section aria-labelledby="history" className="space-y-3">
          <h2 id="history" className="b1-b pt-2 text-lg text-text">
            Payout history
          </h2>
          <ul className="space-y-3">
            {rows.map((r) => (
              <li key={r.id} className="rounded-card border bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="b1-m text-text">
                      {r.delivery} · {r.produce}
                    </p>
                    <p className="b2-r mt-0.5 text-ts">
                      Order <span className="num">{formatNaira(r.orderKobo)}</span> · commission{' '}
                      <span className="num">−{formatNaira(r.commissionKobo)}</span>
                      {r.farmGateCrates && ` · farm-gate, ${r.farmGateCrates} crates`}
                    </p>
                  </div>
                  <span className="num h5-b shrink-0 text-right text-text">
                    <Receive row={r} />
                  </span>
                </div>
                <div className="mt-3">
                  <StatusPill row={r} long />
                </div>
              </li>
            ))}
          </ul>
          <p className="b2-r pt-1 text-ts">
            <Link href="/farmer/pricing" className="text-primary hover:underline">
              How pricing works
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
