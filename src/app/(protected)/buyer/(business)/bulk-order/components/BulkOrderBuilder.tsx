'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, CircleAlert, ShoppingCart, Sparkles } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppOrderSummary from '@/components/AppOrderSummary';
import AppPill from '@/components/AppPill';
import AppProduceQuantityList from '@/components/AppProduceQuantityList';
import { applyPlanDiscount, BULK_MIN_KOBO } from '@/lib/business/plans';
import { useBulkOrder } from '@/lib/business/useBulkOrder';
import { usePlan } from '@/lib/business/usePlan';
import { farmerById, products } from '@/lib/data/mock.data';
import { formatNaira } from '@/lib/utils';
import type { BusinessPlanId } from '@/types/auth.types';
import PlaceBulkOrderDialog, { type BulkLine } from './PlaceBulkOrderDialog';

const ROWS = products.map((p) => ({ product: p, farmer: farmerById(p.farmerId) }));

/** Produce table + live order summary with the plan's bulk discount and the ₦20,000 minimum. */
export default function BulkOrderBuilder({
  userId,
  fallbackPlan,
}: {
  userId: string;
  fallbackPlan: BusinessPlanId;
}) {
  const plan = usePlan(userId, fallbackPlan);
  const quantities = useBulkOrder((s) => s.quantities);
  const setQuantity = useBulkOrder((s) => s.setQuantity);
  const clear = useBulkOrder((s) => s.clear);
  const [reviewing, setReviewing] = useState(false);

  const lines: BulkLine[] = ROWS.flatMap(({ product }) => {
    const quantity = quantities[product.id] ?? 0;
    return quantity > 0 ? [{ product, quantity, amountKobo: product.priceKobo * quantity }] : [];
  });
  const totals = applyPlanDiscount(
    lines.reduce((sum, l) => sum + l.amountKobo, 0),
    plan.id,
  );
  const short = Math.max(0, BULK_MIN_KOBO - totals.subtotalKobo);
  const pct = Math.round(plan.bulkDiscount * 100);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="min-w-0 space-y-3">
        {pct > 0 ? (
          <AppPill tone="gold" caps>
            {plan.name} {pct}% discount applied
          </AppPill>
        ) : (
          <p className="f1-r flex items-center gap-1.5 text-ts">
            <Sparkles className="size-3.5 text-gold" aria-hidden />
            <Link href="/buyer/billing" className="font-bold text-primary hover:underline">
              Upgrade to Growth
            </Link>{' '}
            for 5% off every bulk order.
          </p>
        )}
        <AppProduceQuantityList rows={ROWS} quantities={quantities} onChange={setQuantity} />
      </div>

      <div id="bulk-summary" className="lg:sticky lg:top-22">
        {lines.length === 0 ? (
          <section
            aria-label="Order Summary"
            className="rounded-card border bg-surface p-5 shadow-xs sm:p-6"
          >
            <h2 className="h6-b flex items-center gap-2 text-text">
              <ShoppingCart className="size-5 text-primary" aria-hidden /> Order Summary
            </h2>
            <p className="b2-r py-8 text-center text-ts">Select quantities to build your order.</p>
          </section>
        ) : (
          <AppOrderSummary
            className="lg:static"
            count={lines.length}
            lines={lines.map((l) => ({
              id: l.product.id,
              name: l.product.name,
              quantity: l.quantity,
              amountKobo: l.amountKobo,
              image: l.product.image,
            }))}
            subtotalKobo={totals.subtotalKobo}
            discount={{ label: `${plan.name} discount (${pct}%)`, amountKobo: totals.discountKobo }}
            deliveryKobo={0}
            totalKobo={totals.totalKobo}
            note={
              short > 0 && (
                <p
                  role="status"
                  className="b2-r flex gap-2 rounded-xl border border-gold/40 bg-gold/10 px-3.5 py-3 text-gold-dark"
                >
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                  <span>
                    Minimum order is {formatNaira(BULK_MIN_KOBO)}. Add{' '}
                    <strong className="num">{formatNaira(short)}</strong> more.
                  </span>
                </p>
              )
            }
          >
            <AppButton
              size="lg"
              fullWidth
              disabled={short > 0}
              endIcon={<ArrowRight />}
              onClick={() => setReviewing(true)}
            >
              Place Bulk Order
            </AppButton>
            <AppButton variant="ghost" size="sm" fullWidth onClick={clear}>
              Clear all
            </AppButton>
          </AppOrderSummary>
        )}
      </div>

      {/* Phones: running total stays in view above the tab bar while scrolling the list */}
      {lines.length > 0 && (
        <div className="sticky bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-20 -mx-1 lg:hidden">
          <a
            href="#bulk-summary"
            className="flex items-center justify-between gap-3 rounded-card bg-primary px-4 py-3 text-white shadow-lg"
          >
            <span className="b2-m">
              <span className="num">{lines.length}</span> {lines.length === 1 ? 'item' : 'items'} ·{' '}
              <span className="num font-bold">{formatNaira(totals.totalKobo)}</span>
            </span>
            <span className="b2-b inline-flex items-center gap-1">
              Review <ArrowRight className="size-4" aria-hidden />
            </span>
          </a>
        </div>
      )}

      <PlaceBulkOrderDialog
        open={reviewing}
        onOpenChange={setReviewing}
        plan={plan}
        lines={lines}
        totals={totals}
        onPlaced={clear}
      />
    </div>
  );
}
