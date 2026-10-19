'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppQuantityStepper from '@/components/AppQuantityStepper';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import type { BasketItem } from '@/lib/basket/useBasketItems';
import { formatNaira } from '@/lib/utils';

/** One basket row: photo, name + verified, farmer · unit price, stepper, line total, remove. */
export default function BasketLineItem({
  item,
  onQuantity,
  onRemove,
}: {
  item: BasketItem;
  onQuantity: (qty: number) => void;
  onRemove: () => void;
}) {
  const { product, farmer, quantity, lineTotalKobo } = item;
  const title = product.localName ? `${product.name} (${product.localName})` : product.name;

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto_6rem_auto] sm:gap-x-4 sm:p-5">
      <Link
        href={`/buyer/browse/${product.id}`}
        className="relative row-span-2 size-16 shrink-0 self-start overflow-hidden rounded-xl bg-primary-light sm:row-span-1 sm:size-[72px] sm:self-center"
        tabIndex={-1}
        aria-hidden
      >
        {product.image && (
          <Image src={product.image} alt="" fill sizes="72px" className="object-cover" />
        )}
      </Link>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link href={`/buyer/browse/${product.id}`} className="b1-b text-text hover:text-primary">
            {title}
          </Link>
          {farmer?.verified && <AppVerifiedPill className="text-[10px]" />}
        </div>
        <p className="f1-r mt-1 text-ts">
          {farmer?.name} · <span className="num">{formatNaira(product.priceKobo)}</span>/
          {product.unit}
        </p>
      </div>

      <AppButton
        variant="ghost"
        size="icon-sm"
        onClick={onRemove}
        aria-label={`Remove ${title} from basket`}
        className="col-start-3 row-start-1 self-start text-error hover:bg-error-light hover:text-error sm:col-start-5 sm:self-center"
      >
        <Trash2 />
      </AppButton>

      <div className="col-span-2 col-start-2 flex items-center justify-between gap-3 sm:col-span-2 sm:col-start-3 sm:row-start-1 sm:contents">
        <AppQuantityStepper
          value={quantity}
          onChange={onQuantity}
          min={1}
          max={50}
          className="sm:col-start-3 sm:row-start-1"
        />
        <span className="num b1-b text-text sm:col-start-4 sm:row-start-1 sm:text-right">
          {formatNaira(lineTotalKobo)}
        </span>
      </div>
    </li>
  );
}
