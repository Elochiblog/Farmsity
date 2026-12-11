'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  CalendarPlus,
  Clock,
  Plus,
  RefreshCw,
  ShoppingBasket,
  Trash2,
} from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppEmptyState from '@/components/AppEmptyState';
import AppNote from '@/components/AppNote';
import AppOrderSummary from '@/components/AppOrderSummary';
import AppQuantityStepper from '@/components/AppQuantityStepper';
import AppSkeleton from '@/components/AppSkeleton';
import { useToast } from '@/components/ToastProvider';
import { SUBSTITUTIONS, useBasket, type Substitution } from '@/lib/basket/useBasket';
import { useBasketItems, type BasketItem } from '@/lib/basket/useBasketItems';
import { useBusinessWeek } from '@/lib/business/useBusinessWeek';
import { farmLabel, produceTitle } from '@/lib/catalogue/produce';
import { zoneFor } from '@/lib/delivery/zones';
import { businessCharges, VAT_LABEL } from '@/lib/orders/pricing';
import { useProfileEdit } from '@/lib/profile/useProfileEdits';
import { cn, formatNaira, formatQuantity } from '@/lib/utils';
import AppPageHeader from '@/components/AppPageHeader';

/** "If short" choice as a compact pill select (native, so it works with keyboard and screen readers). */
function SubstitutionSelect({
  value,
  onChange,
  label,
  className,
}: {
  value: Substitution;
  onChange: (v: Substitution) => void;
  label: string;
  className?: string;
}) {
  return (
    <span className={cn('relative inline-flex', className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Substitution)}
        aria-label={`If ${label} is short`}
        className={cn(
          'f1-m h-9 cursor-pointer appearance-none rounded-full pr-8 pl-3.5 outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30',
          value === 'none'
            ? 'bg-muted text-text hover:bg-stroke/60'
            : value === 'call'
              ? 'bg-gold-light text-gold-dark hover:bg-gold/20'
              : 'bg-primary-light text-primary hover:bg-primary/15',
        )}
      >
        {Object.entries(SUBSTITUTIONS).map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 opacity-70"
        aria-hidden
      />
    </span>
  );
}

function Thumb({ item }: { item: BasketItem }) {
  return (
    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-primary-light sm:size-14">
      {item.product.image && (
        <Image src={item.product.image} alt="" fill sizes="56px" className="object-cover" />
      )}
    </span>
  );
}

/**
 * Business basket = "This week's order": the order for the next delivery still open, with
 * quantities, what to do if a farm is short, the estimated total and the standing-order rule.
 */
export default function WeekOrderView({ userId, location }: { userId: string; location: string }) {
  const basket = useBasketItems();
  const { setQuantity, setSub, remove, add, replace } = useBasket.getState();
  const subs = useBasket((s) => s.subs);
  const plan = useBusinessWeek(userId);
  const edit = useProfileEdit(userId);
  const { showToast, showSuccess } = useToast();
  const zone = zoneFor(edit?.location || location);

  if (!basket.hydrated || !plan) {
    return (
      <div className="space-y-6" aria-busy>
        <AppSkeleton className="h-14 w-80 rounded-xl" />
        <AppSkeleton className="h-20 rounded-card" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <AppSkeleton className="h-96 rounded-card" />
          <AppSkeleton className="h-80 rounded-card" />
        </div>
      </div>
    );
  }

  const { week, standing } = plan;
  const lines = basket.items.map((i) => ({ productId: i.product.id, quantity: i.quantity }));
  const charges = businessCharges(basket.subtotalKobo, lines, zone);
  const loadStanding = () => {
    if (!standing) return;
    replace(standing.lines);
    showSuccess(`${standing.name} loaded`, 'Change anything before the cut-off.');
  };
  const removeLine = (item: BasketItem) => {
    remove(item.product.id);
    showToast({
      type: 'info',
      title: `${item.product.name} removed`,
      action: { label: 'Undo', onClick: () => add(item.product.id, item.quantity) },
    });
  };
  const sub = (id: string) => subs[id] ?? 'similar';

  const header = (
    <AppPageHeader
      title="This week’s order"
      subtitle={`For ${week.open.long}${zone ? `, ${zone.hours} · ${zone.name}` : ''}`}
      actions={
        <>
          <AppButton variant="outline" href="/buyer/browse" startIcon={<Plus />}>
            Add an item
          </AppButton>
          <AppButton variant="outline" href="/buyer/bulk-order" startIcon={<CalendarPlus />}>
            Order for a date
          </AppButton>
        </>
      }
    />
  );

  const cutoffNote = (
    <AppNote tone="gold" icon={Clock}>
      <span className="b1-b block text-gold-dark">
        Cut-off {week.open.cutoff.long} · {week.open.cutoff.left} left
      </span>
      {week.rolled
        ? `${week.rolled.from.weekday}’s orders closed ${week.rolled.closedAt}, so this order is for ${week.open.long}.`
        : 'After the cut-off the order is locked and sent to the farms to harvest.'}
    </AppNote>
  );

  if (basket.items.length === 0) {
    return (
      <div className="space-y-6">
        {header}
        {cutoffNote}
        <AppEmptyState
          icon={ShoppingBasket}
          title="Nothing in this week’s order yet"
          description={
            standing
              ? `Start from your standing order (${standing.name}) or shop this week’s harvest.`
              : 'Shop this week’s harvest, or set up a standing order so it fills itself.'
          }
          action={
            <div className="flex flex-col gap-2 sm:flex-row">
              {standing ? (
                <AppButton onClick={loadStanding} startIcon={<RefreshCw />}>
                  Load my standing order
                </AppButton>
              ) : (
                <AppButton href="/buyer/standing-orders" startIcon={<RefreshCw />}>
                  Set up a standing order
                </AppButton>
              )}
              <AppButton variant="outline" href="/buyer/browse">
                Shop
              </AppButton>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {header}
      {cutoffNote}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-4">
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-card border bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">This week’s order</caption>
              <thead className="bg-cream/60">
                <tr className="f1-m text-ts">
                  <th scope="col" className="px-5 py-3 font-medium">
                    Item
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">
                    Quantity
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">
                    If short
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">
                    Line total
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {basket.items.map((item) => {
                  const title = produceTitle(item.product);
                  return (
                    <tr key={item.product.id} className="align-middle">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Thumb item={item} />
                          <div className="min-w-0">
                            <Link
                              href={`/buyer/browse/${item.product.id}`}
                              className="b2-b text-text hover:text-primary"
                            >
                              {title}
                            </Link>
                            <p className="f1-r text-ts">{farmLabel(item.farmer)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="num b2-r px-3 py-4 whitespace-nowrap text-text">
                        {formatNaira(item.product.priceKobo)}
                        <span className="f1-r text-ts">/{item.product.unit}</span>
                      </td>
                      <td className="px-3 py-4">
                        <AppQuantityStepper
                          value={item.quantity}
                          onChange={(q) => setQuantity(item.product.id, q)}
                          min={1}
                          label={title}
                          unit={item.product.unit === 'kg' ? 'kg' : undefined}
                        />
                      </td>
                      <td className="px-3 py-4">
                        <SubstitutionSelect
                          value={sub(item.product.id)}
                          onChange={(v) => setSub(item.product.id, v)}
                          label={title}
                        />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <span className="num b2-b text-text">
                            {formatNaira(item.lineTotalKobo)}
                          </span>
                          <AppButton
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeLine(item)}
                            aria-label={`Remove ${title}`}
                            className="text-ts hover:bg-error-light hover:text-error"
                          >
                            <Trash2 />
                          </AppButton>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Phone cards */}
          <ul className="space-y-3 md:hidden">
            {basket.items.map((item) => {
              const title = produceTitle(item.product);
              return (
                <li key={item.product.id} className="space-y-3 rounded-card border bg-white p-4">
                  <div className="flex items-start gap-3">
                    <Thumb item={item} />
                    <div className="min-w-0 flex-1">
                      <p className="b2-b text-text">{title}</p>
                      <p className="f1-r text-ts">{farmLabel(item.farmer)}</p>
                      <p className="num f1-r text-ts">
                        {formatNaira(item.product.priceKobo)}/{item.product.unit} ·{' '}
                        {formatQuantity(item.quantity, item.product.unit)}
                      </p>
                    </div>
                    <AppButton
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => removeLine(item)}
                      aria-label={`Remove ${title}`}
                      className="-mt-1 -mr-1 text-ts hover:bg-error-light hover:text-error"
                    >
                      <Trash2 />
                    </AppButton>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <AppQuantityStepper
                      value={item.quantity}
                      onChange={(q) => setQuantity(item.product.id, q)}
                      min={1}
                      label={title}
                    />
                    <span className="num b1-b text-text">{formatNaira(item.lineTotalKobo)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t pt-3">
                    <span className="f1-m text-ts">If short</span>
                    <SubstitutionSelect
                      value={sub(item.product.id)}
                      onChange={(v) => setSub(item.product.id, v)}
                      label={title}
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          {standing && (
            <AppNote icon={RefreshCw}>
              <span className="b2-b block">This order starts from your standing order.</span>
              Change any line by up to 10% and it goes straight to the farms. Bigger changes are
              confirmed with the farms first, and we&rsquo;ll message you if a line can&rsquo;t be
              met.
            </AppNote>
          )}
        </div>

        <AppOrderSummary
          count={basket.items.length}
          subtotalLabel="Produce subtotal"
          subtotalKobo={charges.subtotalKobo}
          serviceKobo={charges.serviceKobo}
          deliveryLabel={`Delivery${zone ? ` · ${zone.name}` : ''}`}
          deliveryKobo={charges.deliveryKobo}
          surchargeKobo={charges.surchargeKobo}
          vat={{ label: `VAT (${VAT_LABEL} on fee and delivery)`, amountKobo: charges.vatKobo }}
          totalLabel="Estimated total"
          totalKobo={charges.totalKobo}
          note={
            <p className="f1-r rounded-btn-radius bg-cream/60 px-3.5 py-2.5 text-ts">
              Estimated before delivery. You&rsquo;re charged for what you receive: short lines are
              credited at the receiving check.
            </p>
          }
        >
          <AppButton size="lg" fullWidth href="/buyer/checkout" endIcon={<ArrowRight />}>
            Review and pay
          </AppButton>
        </AppOrderSummary>
      </div>
    </div>
  );
}
