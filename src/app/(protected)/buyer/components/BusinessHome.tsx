'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Clock,
  MessageCircle,
  Minus,
} from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppNote from '@/components/AppNote';
import AppPill from '@/components/AppPill';
import AppSkeleton from '@/components/AppSkeleton';
import { shortDays, useBusinessWeek } from '@/lib/business/useBusinessWeek';
import { farmLabel } from '@/lib/catalogue/produce';
import {
  accountManager,
  businessIssues,
  businessMonthToDate,
  farmerById,
  priceChanges,
  productById,
} from '@/lib/data/mock.data';
import type { BuyerWeek } from '@/lib/delivery/schedule';
import { zoneFor } from '@/lib/delivery/zones';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';
import { cn, formatNaira, formatPhoneLocal } from '@/lib/utils';
import AppPageHeader from '@/components/AppPageHeader';
import DeliveryTracker from './DeliveryTracker';

const card = 'rounded-card border bg-white p-5 sm:p-6';

function NextDelivery({ week, hours }: { week: BuyerWeek; hours?: string }) {
  const { next } = week;
  const done = next.stage >= next.steps.length;
  return (
    <section aria-labelledby="next-delivery" className={cn(card, 'space-y-6 sm:p-7')}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <p id="next-delivery" className="f1-m tracking-widest text-ts uppercase">
            Next delivery
          </p>
          <p className="h5-b text-text sm:text-2xl">
            {next.long}
            {hours && `, ${hours}`}
          </p>
        </div>
        <AppPill tone="success" icon={<CircleCheck />}>
          {done ? 'Delivered' : 'On track'}
        </AppPill>
      </div>
      <DeliveryTracker steps={next.steps} stage={next.stage} />
    </section>
  );
}

function PriceChanges() {
  return (
    <section aria-labelledby="price-changes" className={card}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 id="price-changes" className="b1-b text-text sm:text-lg">
          Price changes this week
        </h2>
        <Link href="/buyer/browse" className="f1-m text-primary hover:underline">
          Shop all
        </Link>
      </div>
      <ul className="divide-y">
        {priceChanges.map(({ productId, fromKobo }) => {
          const p = productById(productId);
          if (!p) return null;
          const diff = p.priceKobo - fromKobo;
          const pct = Math.round((Math.abs(diff) / fromKobo) * 100);
          return (
            <li key={productId} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                {p.image && (
                  <Image src={p.image} alt="" fill sizes="44px" className="object-cover" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="b2-b block truncate text-text">{p.name}</span>
                <span className="f1-r block truncate text-ts">
                  {farmLabel(farmerById(p.farmerId))}
                </span>
              </span>
              <span className="text-right">
                <span className="num b2-b block text-text">
                  {formatNaira(p.priceKobo)}
                  <span className="f1-r text-ts"> /{p.unit}</span>
                </span>
                {diff === 0 ? (
                  <span className="f1-m inline-flex items-center gap-1 text-ts">
                    <Minus className="size-3.5" aria-hidden /> No change
                  </span>
                ) : (
                  <span
                    className={cn(
                      'f1-m inline-flex items-center gap-1',
                      diff > 0 ? 'text-gold-dark' : 'text-primary',
                    )}
                  >
                    {diff > 0 ? (
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    ) : (
                      <ArrowDownRight className="size-3.5" aria-hidden />
                    )}
                    {diff > 0 ? 'Up' : 'Down'} {pct}% from{' '}
                    <span className="num">{formatNaira(fromKobo)}</span>
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function MonthToDate({ month }: { month: string }) {
  const rows = [
    ['Spend', businessMonthToDate.spendKobo],
    ['Service fees', businessMonthToDate.serviceFeesKobo],
    ['Credits', -businessMonthToDate.creditsKobo],
  ] as const;
  return (
    <section aria-labelledby="month" className={card}>
      <h2 id="month" className="b1-b mb-4 text-text sm:text-lg">
        {month} so far
      </h2>
      <dl className="space-y-3">
        {rows.map(([label, kobo]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="b2-r text-ts">{label}</dt>
            <dd className={cn('num b2-b', kobo < 0 ? 'text-primary' : 'text-text')}>
              {kobo < 0 ? `−${formatNaira(-kobo)}` : formatNaira(kobo)}
            </dd>
          </div>
        ))}
      </dl>
      <AppButton
        variant="outline"
        fullWidth
        href="/buyer/billing"
        endIcon={<ArrowRight />}
        className="mt-5"
      >
        View invoices
      </AppButton>
    </section>
  );
}

function Issues() {
  return (
    <section aria-labelledby="issues" className={card}>
      <h2 id="issues" className="b1-b mb-4 text-text sm:text-lg">
        Issues
      </h2>
      {businessIssues.length ? (
        <ul className="space-y-3">
          {businessIssues.map((i) => (
            <li key={i.id} className="flex items-start justify-between gap-3">
              <Link href={`/buyer/orders/${i.orderId}`} className="group min-w-0">
                <span className="b2-b block text-text group-hover:text-primary">{i.title}</span>
                <span className="f1-r block text-ts">{i.detail}</span>
              </Link>
              <AppPill tone={i.status === 'credited' ? 'success' : 'warning'} className="shrink-0">
                {i.status === 'credited' ? 'Credited' : 'Reviewing'}
              </AppPill>
            </li>
          ))}
        </ul>
      ) : (
        <p className="b2-r text-ts">No open issues. Report one at the receiving check.</p>
      )}
    </section>
  );
}

function AccountManager() {
  return (
    <section aria-labelledby="manager" className={cn(card, 'bg-cream/50')}>
      <p id="manager" className="f1-m tracking-widest text-ts uppercase">
        Your account manager
      </p>
      <p className="b1-b mt-2 text-text sm:text-lg">{accountManager.name}</p>
      <p className="num b2-r text-ts">{formatPhoneLocal(accountManager.phone)}</p>
      <AppButton
        variant="outline"
        fullWidth
        href={`https://wa.me/${accountManager.phone.replace(/\D/g, '')}`}
        target="_blank"
        startIcon={<MessageCircle />}
        className="mt-4 bg-white"
      >
        WhatsApp
      </AppButton>
    </section>
  );
}

/**
 * Business home (Figma "Good morning, Ewa Kitchen"): next delivery with its tracker, the next
 * cut-off, this week's price changes, and month-to-date money, issues and the account manager.
 * The week is worked out after the standing orders load (their days set the deliveries).
 */
export default function BusinessHome({
  userId,
  businessName,
  businessType,
  location,
  greeting,
  month,
}: {
  userId: string;
  businessName: string;
  businessType: string;
  location: string;
  greeting: string;
  /** "November" (server time, so it matches the first render) */
  month: string;
}) {
  const edit = useProfileEdit(userId);
  // Client-only (after the standing orders load): the server render shows skeletons instead
  const plan = useBusinessWeek(userId);
  const week = plan?.week;
  const where = edit?.location || location;
  const zone = zoneFor(where);

  return (
    <div className="space-y-8">
      <AppPageHeader
        title={`${greeting}, ${edit?.businessName || businessName}`}
        subtitle={
          <>
            {edit?.businessType || businessType} · {where}
            {plan && ` · deliveries every ${shortDays(plan.days)}`}
          </>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-6">
          {week ? (
            <>
              <NextDelivery week={week} hours={zone?.hours} />
              <AppNote tone="gold" icon={Clock} className="[&>div]:flex-1">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <p>
                    <span className="b1-b block text-gold-dark">
                      Next cut-off: {week.open.cutoff.short}
                    </span>
                    {week.open.cutoff.left} left to change {week.open.weekday}&rsquo;s order.
                  </p>
                  <AppButton
                    variant="outline"
                    href="/buyer/basket"
                    endIcon={<ArrowRight />}
                    className="shrink-0 bg-white"
                  >
                    Edit {week.open.weekday}&rsquo;s order
                  </AppButton>
                </div>
              </AppNote>
            </>
          ) : (
            <>
              <AppSkeleton className="h-52 rounded-card" />
              <AppSkeleton className="h-20 rounded-card" />
            </>
          )}
          <PriceChanges />
        </div>

        <aside className="space-y-6" aria-label="Account">
          <MonthToDate month={month} />
          <Issues />
          <AccountManager />
        </aside>
      </div>
    </div>
  );
}
