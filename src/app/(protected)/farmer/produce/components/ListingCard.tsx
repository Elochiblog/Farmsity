'use client';

import Image from 'next/image';
import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import AppAvailabilityToggle from '@/components/AppAvailabilityToggle';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppSelect from '@/components/AppSelect';
import AppStockIndicator from '@/components/AppStockIndicator';
import { type ListingChange, marketRange, withChanges } from '@/lib/farmer/useInventory';
import { cn, formatNaira } from '@/lib/utils';
import type { Product, StockStatus } from '@/types/catalogue.types';

const STOCK_OPTIONS: { value: StockStatus; label: string }[] = [
  { value: 'in_stock', label: 'In stock' },
  { value: 'low_stock', label: 'Low stock' },
  { value: 'out_of_stock', label: 'Out of stock' },
];
const MIN_KOBO = 5_000; // ₦50
const MAX_KOBO = 50_000_000; // ₦500,000

/** One listing: availability switch, stock level, price per unit with the Lagos market guide. */
export default function ListingCard({
  product,
  change,
  onChange,
}: {
  product: Product;
  change?: ListingChange;
  onChange: (change: ListingChange, message: string) => void;
}) {
  const listing = withChanges(product, change);
  const range = marketRange(product.priceKobo);
  const [price, setPrice] = useState<string>();
  const typed = price ?? String(listing.priceKobo / 100);
  const typedKobo = Math.round(Number(typed.replace(/[,\s]/g, '')) * 100);
  const valid = Number.isFinite(typedKobo) && typedKobo >= MIN_KOBO && typedKobo <= MAX_KOBO;
  const dirty = price !== undefined && typedKobo !== listing.priceKobo;
  const above = valid && typedKobo > range.highKobo;
  const below = valid && typedKobo < range.lowKobo;

  const savePrice = () => {
    if (!valid) return;
    onChange(
      { priceKobo: typedKobo },
      `${product.name}: ${formatNaira(typedKobo)} / ${product.unit}`,
    );
    setPrice(undefined);
  };

  return (
    <article
      aria-labelledby={`listing-${product.id}`}
      className={cn(
        'flex flex-col gap-4 rounded-card border bg-surface p-4 shadow-xs sm:p-5',
        !listing.available && 'bg-muted/40',
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          className={cn(
            'relative size-14 shrink-0 overflow-hidden rounded-xl bg-primary-light',
            !listing.available && 'opacity-60 grayscale',
          )}
        >
          {product.image && (
            <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />
          )}
        </span>
        <div className="min-w-32 flex-1">
          <h2 id={`listing-${product.id}`} className="b1-b text-text">
            {product.name}
          </h2>
          <p className="f1-r flex flex-wrap items-center gap-x-2 text-ts">
            <span className="num">
              {formatNaira(listing.priceKobo)} / {product.unit}
            </span>
            <AppStockIndicator status={listing.stock} />
          </p>
        </div>
        <AppAvailabilityToggle
          className="ml-auto"
          label={product.name}
          checked={listing.available}
          onCheckedChange={(v) =>
            onChange(
              // Turning on something marked out of stock puts it back in stock
              v && listing.stock === 'out_of_stock'
                ? { available: v, stock: 'in_stock' }
                : { available: v },
              v ? `${product.name} is available` : `${product.name} hidden from buyers`,
            )
          }
        />
      </div>

      <div className="grid gap-4 border-t pt-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              savePrice();
            }}
            className="flex items-end gap-2"
          >
            <AppInput
              label={`Price per ${product.unit}`}
              startAddon="₦"
              inputMode="decimal"
              value={typed}
              onChange={(e) => setPrice(e.target.value)}
              error={price !== undefined && !valid ? `Enter ₦50 – ₦500,000` : undefined}
              containerClassName="min-w-0 flex-1"
            />
            {dirty && (
              <AppButton type="submit" size="md" disabled={!valid} className="mb-px h-11 shrink-0">
                Save
              </AppButton>
            )}
          </form>
          <p
            className={cn(
              'f1-r flex items-start gap-1.5',
              above || below ? 'text-gold-dark' : 'text-ts',
            )}
          >
            <TrendingUp className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span>
              Lagos market today:{' '}
              <span className="num">
                {formatNaira(range.lowKobo)} – {formatNaira(range.highKobo)}
              </span>
              {above && '. Above the market range, so it may sell slower.'}
              {below && '. Below the market range: you could charge more.'}
            </span>
          </p>
        </div>
        <AppSelect
          label="Stock level"
          options={STOCK_OPTIONS}
          value={listing.stock}
          hint="Low stock shows a warning to buyers."
          onChange={(e) => {
            const stock = e.target.value as StockStatus;
            onChange(
              stock === 'out_of_stock' ? { stock, available: false } : { stock },
              `${product.name}: ${STOCK_OPTIONS.find((o) => o.value === stock)?.label}`,
            );
          }}
        />
      </div>
    </article>
  );
}
