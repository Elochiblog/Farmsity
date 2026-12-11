import Image, { type StaticImageData } from 'next/image';
import { cn, formatNaira } from '@/lib/utils';

export interface AppOrderSummaryLine {
  id: string;
  name: string;
  quantity: number;
  amountKobo: number;
  image?: StaticImageData | string;
}

export interface AppOrderSummaryProps {
  title?: string;
  /** Item list (checkout). Omit for a totals-only summary (basket). */
  lines?: AppOrderSummaryLine[];
  subtotalKobo: number;
  /** Label for the subtotal row (default "Subtotal"; checkout uses "Produce") */
  subtotalLabel?: React.ReactNode;
  /** Farmsity service fee — row hidden when omitted */
  serviceKobo?: number;
  /** Small text under the service fee row */
  serviceHint?: React.ReactNode;
  /** Omit to hide the delivery row */
  deliveryKobo?: number;
  /** Label for the delivery row, e.g. "Delivery · Ikeja" */
  deliveryLabel?: React.ReactNode;
  /** Bulk (second van) surcharge — row hidden when 0 or omitted */
  surchargeKobo?: number;
  /** VAT on the fee and delivery — row hidden when omitted */
  vat?: { label: React.ReactNode; amountKobo: number };
  /** Label for the total row (default "Total") */
  totalLabel?: React.ReactNode;
  /** e.g. { label: 'Premium discount (10%)', amountKobo: 227000 } — shown as a negative line */
  discount?: { label: string; amountKobo: number };
  totalKobo: number;
  /** Small count next to the title, e.g. number of items */
  count?: number;
  /** Note under the totals, e.g. the chosen delivery window */
  note?: React.ReactNode;
  /** Primary action(s) */
  children?: React.ReactNode;
  className?: string;
}

/** Order Summary card — basket + checkout sidebars. Sticky beside the content from `lg`. */
export default function AppOrderSummary({
  title = 'Order Summary',
  lines,
  subtotalKobo,
  subtotalLabel = 'Subtotal',
  serviceKobo,
  serviceHint,
  deliveryKobo,
  deliveryLabel = 'Delivery',
  surchargeKobo,
  vat,
  totalLabel = 'Total',
  discount,
  totalKobo,
  count,
  note,
  children,
  className,
}: AppOrderSummaryProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        'rounded-card border bg-surface p-5 shadow-xs sm:p-6 lg:sticky lg:top-22',
        className,
      )}
    >
      <h2 className="h6-b flex items-center gap-2 text-text">
        {title}
        {!!count && (
          <span className="num f1-b rounded-full bg-primary-light px-2 py-0.5 text-primary">
            {count}
          </span>
        )}
      </h2>

      {lines && lines.length > 0 && (
        <ul className="mt-5 space-y-3 border-b pb-5">
          {lines.map((l) => (
            <li key={l.id} className="flex items-center gap-3">
              <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-primary-light">
                {l.image && (
                  <Image src={l.image} alt="" fill sizes="44px" className="object-cover" />
                )}
              </span>
              <span className="b2-r min-w-0 flex-1 text-text">
                <span className="line-clamp-2">
                  {l.name} <span className="num text-ts">× {l.quantity}</span>
                </span>
              </span>
              <span className="num b2-b shrink-0 text-text">{formatNaira(l.amountKobo)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className={cn('space-y-3', lines?.length ? 'mt-5' : 'mt-5')}>
        <div className="flex justify-between gap-4">
          <dt className="b2-r text-ts">{subtotalLabel}</dt>
          <dd className="num b2-b text-text">{formatNaira(subtotalKobo)}</dd>
        </div>
        {serviceKobo !== undefined && (
          <div>
            <div className="flex justify-between gap-4">
              <dt className="b2-r text-ts">Service fee</dt>
              <dd className="num b2-b text-text">{formatNaira(serviceKobo)}</dd>
            </div>
            {serviceHint && <p className="f1-r mt-0.5 max-w-60 text-ts">{serviceHint}</p>}
          </div>
        )}
        {discount && discount.amountKobo > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="b2-r text-ts">{discount.label}</dt>
            <dd className="num b2-b text-primary">−{formatNaira(discount.amountKobo)}</dd>
          </div>
        )}
        {deliveryKobo !== undefined && (
          <div className="flex justify-between gap-4">
            <dt className="b2-r text-ts">{deliveryLabel}</dt>
            <dd className={cn('num b2-b', deliveryKobo === 0 ? 'text-primary' : 'text-text')}>
              {deliveryKobo === 0 ? 'Free' : formatNaira(deliveryKobo)}
            </dd>
          </div>
        )}
        {!!surchargeKobo && (
          <div className="flex justify-between gap-4">
            <dt className="b2-r text-ts">Bulk delivery (second van)</dt>
            <dd className="num b2-b text-text">{formatNaira(surchargeKobo)}</dd>
          </div>
        )}
        {vat && (
          <div className="flex justify-between gap-4">
            <dt className="b2-r text-ts">{vat.label}</dt>
            <dd className="num b2-b text-text">{formatNaira(vat.amountKobo)}</dd>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-4 border-t pt-3">
          <dt className="b1-b text-text">{totalLabel}</dt>
          <dd className="num h5-b text-primary">{formatNaira(totalKobo)}</dd>
        </div>
      </dl>

      {note && <div className="mt-4">{note}</div>}
      {children && <div className="mt-5 space-y-2">{children}</div>}
    </section>
  );
}
