'use client';

import Image from 'next/image';
import { Plus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { useToast } from '@/components/ToastProvider';
import { useBasket } from '@/lib/basket/useBasket';
import { productById } from '@/lib/data/mock.data';
import { formatNaira, formatQuantity } from '@/lib/utils';
import type { OrderLine } from '@/types/order.types';

/** Business "Quick Reorder": regular items at their usual quantity, one tap into the basket. */
export default function QuickReorderGrid({ lines }: { lines: readonly OrderLine[] }) {
  const add = useBasket((s) => s.add);
  const { showSuccess } = useToast();
  const items = lines.flatMap((l) => {
    const product = productById(l.productId);
    return product ? [{ product, quantity: l.quantity }] : [];
  });

  return (
    <ul className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
      {items.map(({ product, quantity }) => {
        const amount = formatQuantity(quantity, product.unit);
        return (
          <li
            key={product.id}
            className="flex flex-col gap-3 rounded-card border bg-surface p-3 shadow-xs max-[399px]:flex-row max-[399px]:items-center sm:p-4"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-primary-light">
                {product.image && (
                  <Image src={product.image} alt="" fill sizes="44px" className="object-cover" />
                )}
              </span>
              <div className="min-w-0">
                <p className="b2-b truncate text-text">{product.name}</p>
                <p className="f1-r text-ts">
                  <span className="num">{amount}</span> ·{' '}
                  <span className="num">{formatNaira(product.priceKobo * quantity)}</span>
                </p>
              </div>
            </div>
            <AppButton
              size="sm"
              fullWidth
              className="max-[399px]:w-auto max-[399px]:shrink-0"
              startIcon={<Plus />}
              aria-label={`Add ${amount} of ${product.name} to basket`}
              onClick={() => {
                add(product.id, quantity);
                showSuccess(`${product.name} added`, `${amount} in your basket.`);
              }}
            >
              Add
            </AppButton>
          </li>
        );
      })}
    </ul>
  );
}
