'use client';

import { farmerById, productById } from '@/lib/data/mock.data';
import type { Farmer, Product } from '@/types/catalogue.types';
import { useBasket } from './useBasket';
import { useStoreHydrated } from '@/lib/hooks/useStoreHydrated';

export interface BasketItem {
  product: Product;
  farmer?: Farmer;
  quantity: number;
  lineTotalKobo: number;
}

/**
 * Basket lines joined to catalogue products, with the produce subtotal. Fees and delivery depend on
 * the address: see zoneCharges.
 * `hydrated` is false until the persisted basket loads from localStorage — render a skeleton
 * until then so the server HTML (always empty) doesn't flash an "empty basket" state.
 */
export function useBasketItems() {
  const lines = useBasket((s) => s.lines);
  const hydrated = useStoreHydrated(useBasket);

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

  return { hydrated, items, unitCount, subtotalKobo: subtotal };
}
