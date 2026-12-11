'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CircleCheck, Clock, ShieldCheck, Truck, XCircle } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppNote from '@/components/AppNote';
import AppPill from '@/components/AppPill';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import type { FarmerOrderRequest } from '@/lib/data/mock.data';
import type { FarmerWeek } from '@/lib/delivery/schedule';
import { buyerLabel, requestLines, requestValue } from '@/lib/farmer/money';
import { stageOf, useFarmerOrders, useFarmerOrderStatus } from '@/lib/farmer/useFarmerOrders';
import { formatNaira, formatQuantity } from '@/lib/utils';
import DeclineDialog from '../../../components/DeclineDialog';
import FarmerPageHeader from '../../../components/FarmerPageHeader';
import MoneyBreakdown from '../../../components/MoneyBreakdown';

const CARD = 'rounded-card border bg-surface';

/**
 * One order request: what, for whom, where to drop it off, and what the farmer receives after
 * commission. Accept, or "I can't supply this" (asks why).
 */
export default function OrderRequestView({
  request,
  week,
  clusterPoint,
}: {
  request: FarmerOrderRequest;
  week: FarmerWeek;
  clusterPoint: string;
}) {
  const status = useFarmerOrderStatus();
  const stage = stageOf(request, status);
  const accept = useFarmerOrders((s) => s.accept);
  const { showSuccess } = useToast();
  const [accepting, setAccepting] = useState(false);
  const [declining, setDeclining] = useState(false);
  const lines = requestLines(request);
  const value = requestValue(request);
  const dropOff = `${clusterPoint}, ${week.dropOff.weekday} by ${week.dropOff.time}`;

  const onAccept = async () => {
    setAccepting(true);
    // TODO(Phase 4): POST /farmer/requests/:id/accept
    await mockLatency();
    accept(request.id);
    setAccepting(false);
    showSuccess('Order accepted', `Bring it to ${dropOff}.`);
  };

  const actions =
    stage === 'new' ? (
      <div className="space-y-3">
        <div className="grid gap-3 lg:grid-cols-2">
          <AppButton
            size="lg"
            fullWidth
            loading={accepting}
            onClick={onAccept}
            className="h-13 rounded-xl text-base"
          >
            <span className="lg:hidden">Accept order</span>
            <span className="hidden lg:inline">Accept</span>
          </AppButton>
          <AppButton
            variant="outline"
            size="lg"
            fullWidth
            disabled={accepting}
            onClick={() => setDeclining(true)}
            className="h-13 rounded-xl border-primary text-base"
          >
            <span className="lg:hidden">I can&apos;t supply this</span>
            <span className="hidden lg:inline">Decline</span>
          </AppButton>
        </div>
        <p className="b2-r text-ts lg:hidden">
          If you decline, tell us why. It helps us plan your next orders.
        </p>
      </div>
    ) : stage === 'declined' ? (
      <AppNote icon={XCircle} tone="cream">
        You declined this request. We&apos;ve offered it to another farmer.
      </AppNote>
    ) : (
      <AppNote icon={CircleCheck}>
        {stage === 'ready' ? 'Packed and ready.' : 'You accepted this order.'} Bring it to {dropOff}
        .
      </AppNote>
    );

  return (
    <div className="space-y-6">
      <FarmerPageHeader
        title="Order request"
        backHref="/farmer/orders"
        subtitle={
          <span className="hidden lg:inline">
            For {week.delivery.long}
            {stage === 'new' && ` · reply by ${week.replyBy.relative}`}
          </span>
        }
      />

      {stage === 'new' && (
        <AppNote
          icon={Clock}
          tone="gold"
          title={`Respond by ${week.replyBy.short}`}
          className="lg:hidden"
        >
          If you don&apos;t respond, the order goes to another farmer.
        </AppNote>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)] lg:gap-8">
        <div className="min-w-0 space-y-5">
          {/* Desktop: the request as label / value rows */}
          <dl className={`${CARD} hidden px-8 py-3 lg:block`}>
            {[
              ['Buyer', buyerLabel(request) + (request.weekly ? ' · weekly order' : '')],
              [
                'Items',
                lines
                  .map(
                    (l) =>
                      `${l.product.name} ${formatQuantity(l.quantity, l.product.unit)} at ${formatNaira(l.priceKobo)}/${l.product.unit}`,
                  )
                  .join(' · '),
              ],
              ['Drop-off', dropOff],
              ['Quality check', 'Weighed and checked by our field agent at drop-off'],
            ].map(([label, text]) => (
              <div key={label} className="grid grid-cols-[10rem_minmax(0,1fr)] gap-6 py-5">
                <dt className="b1-m text-ts">{label}</dt>
                <dd className="b1-r text-text lg:text-lg">{text}</dd>
              </div>
            ))}
          </dl>

          {/* Phones: buyer + lines, then the drop-off */}
          <section aria-label="Order" className={`${CARD} px-5 py-2 lg:hidden`}>
            <div className="flex items-center justify-between gap-3 border-b py-4">
              <h2 className="b1-b text-lg text-text">
                {request.buyerType} in {request.area}
              </h2>
              {request.weekly && (
                <AppPill tone="neutral" className="bg-cream/70 px-3 py-1 text-sm text-text">
                  Weekly order
                </AppPill>
              )}
            </div>
            <ul className="divide-y">
              {lines.map((l) => (
                <li key={l.product.id} className="flex items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <p className="b1-b text-text">
                      {l.product.name} · {formatQuantity(l.quantity, l.product.unit)}
                    </p>
                    <p className="b2-r text-ts">
                      Your price {formatNaira(l.priceKobo)}/{l.product.unit}
                    </p>
                  </div>
                  <span className="num h5-b text-text">{formatNaira(l.kobo)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Drop-off" className={`${CARD} flex gap-3.5 p-5 lg:hidden`}>
            <Truck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="b1-b text-text">
                Bring to your cluster point on {week.dropOff.weekday} by {week.dropOff.time}
              </h2>
              <p className="b2-r mt-1 text-ts">
                {clusterPoint}, {week.dropOff.short}. Our field agent weighs it with you, and we
                take it on to Lagos.
              </p>
            </div>
          </section>
        </div>

        <section aria-labelledby="your-money" className={`${CARD} space-y-5 p-5 sm:p-6 lg:p-8`}>
          <h2 id="your-money" className="b1-b text-lg text-text lg:text-xl">
            <span className="lg:hidden">What you receive</span>
            <span className="hidden lg:inline">Your money</span>
          </h2>
          <MoneyBreakdown orderKobo={value} divided={false} className="lg:[&_dt]:text-lg" />
          <AppNote icon={ShieldCheck}>
            The buyer has paid. Your money is held until delivery, then paid within 24 hours.
          </AppNote>
          <div className="hidden lg:block">{actions}</div>
          <p className="b2-r text-ts">
            <Link href="/farmer/pricing" className="text-primary hover:underline">
              How pricing works
            </Link>
          </p>
        </section>
      </div>

      <div className="lg:hidden">{actions}</div>

      <DeclineDialog request={declining ? request : null} onClose={() => setDeclining(false)} />
    </div>
  );
}
