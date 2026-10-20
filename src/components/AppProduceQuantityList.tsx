'use client';

import AppQuantityStepper from '@/components/AppQuantityStepper';
import AppStockIndicator from '@/components/AppStockIndicator';
import { cn, formatNaira } from '@/lib/utils';
import type { Farmer, Product } from '@/types/catalogue.types';

export interface AppProduceQuantityListProps {
  rows: readonly { product: Product; farmer?: Farmer }[];
  quantities: Readonly<Record<string, number>>;
  onChange: (productId: string, quantity: number) => void;
  /** Compact = no column header, tighter rows (inside forms) */
  compact?: boolean;
  className?: string;
}

/**
 * Produce · price/unit · stock · quantity — the Bulk Order table and the standing-order item picker.
 * Columns from `md`; on phones each row stacks (name on top, price/stock + stepper below).
 */
export default function AppProduceQuantityList({
  rows,
  quantities,
  onChange,
  compact,
  className,
}: AppProduceQuantityListProps) {
  const cols = 'md:grid-cols-[minmax(0,1fr)_7rem_6.5rem_auto]';
  return (
    <div
      className={cn(
        'overflow-hidden rounded-card border bg-surface',
        !compact && 'shadow-xs',
        className,
      )}
    >
      {!compact && (
        <div
          aria-hidden
          className={cn(
            'f1-b hidden gap-4 border-b bg-muted/50 px-5 py-3 tracking-wide text-ts uppercase md:grid',
            cols,
          )}
        >
          <span>Produce</span>
          <span>Price / unit</span>
          <span>Stock</span>
          <span className="w-28 text-center">Quantity</span>
        </div>
      )}
      <ul className="divide-y">
        {rows.map(({ product, farmer }) => {
          const qty = quantities[product.id] ?? 0;
          const out = product.stock === 'out_of_stock';
          return (
            <li
              key={product.id}
              className={cn(
                'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 transition-colors',
                cols,
                compact ? 'px-4 py-3' : 'px-4 py-3.5 sm:px-5',
                qty > 0 && 'bg-primary-light/40',
              )}
            >
              <div className="col-span-2 min-w-0 md:col-span-1">
                <p className="b2-b text-text">{product.name}</p>
                <p className="f1-r text-ts">
                  {farmer?.name && `${farmer.name} · `}per {product.unit}
                </p>
              </div>
              <div className="flex items-center gap-3 md:contents">
                <span className="num b2-b text-primary">{formatNaira(product.priceKobo)}</span>
                <AppStockIndicator status={product.stock} />
              </div>
              <AppQuantityStepper
                value={qty}
                onChange={(v) => onChange(product.id, v)}
                label={product.name}
                disabled={out}
                className="justify-self-end"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
