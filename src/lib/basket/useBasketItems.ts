'use client';

import { useSyncExternalStore } from 'react';
import { DELIVERY_FEE_KOBO, FREE_DELIVERY_MIN_KOBO } from '@/lib/constants';
import { farmerById, productById } from '@/lib/data/mock.data';
import type { Farmer, Product } from '@/types/catalogue.types';
import { useBasket } from './useBasket';

export interface BasketItem {
  product: Product;
  farmer?: Farmer;
  quantity: number;
  lineTotalKobo: number;
}

/** Delivery fee + totals for a subtotal — the single source of the delivery rule. */
export function basketTotals(subtotalKobo: number) {
  const freeDelivery = subtotalKobo >= FREE_DELIVERY_MIN_KOBO;
  const deliveryKobo = subtotalKobo === 0 || freeDelivery ? 0 : DELIVERY_FEE_KOBO;
  return {
    subtotalKobo,
    deliveryKobo,
    totalKobo: subtotalKobo + deliveryKobo,
    freeDelivery,
    /** How much more to spend for free delivery (0 when already free) */
    toFreeDeliveryKobo: Math.max(0, FREE_DELIVERY_MIN_KOBO - subtotalKobo),
  };
}

/**
 * Basket lines joined to catalogue products, with totals.
 * `hydrated` is false until the persisted basket loads from localStorage — render a skeleton
 * until then so the server HTML (always empty) doesn't flash an "empty basket" state.
 */
export function useBasketItems() {
  const lines = useBasket((s) => s.lines);
  const hydrated = useSyncExternalStore(
    (cb) => useBasket.persist.onFinishHydration(cb),
    () => useBasket.persist.hasHydrated(),
    () => false,
  );

  const items: BasketItem[] = lines.flatMap((l) => {
    const product = productById(l.productId);
    if (!product) return [];
    return [
      {
        product,
        farmer: farmerById(product.farmerId),
        quantity: l.quantity,
        lineTotalKobo: product.priceKobo * l.quantity,
      },
    ];
  });
  const subtotal = items.reduce((sum, i) => sum + i.lineTotalKobo, 0);
  const unitCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return { hydrated, items, unitCount, ...basketTotals(subtotal) };
}
