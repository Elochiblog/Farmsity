import { productById } from '@/lib/data/mock.data';
import type { OrderLine } from '@/types/order.types';

export interface StarterBasket {
  id: string;
  name: string;
  /** One line under the name */
  blurb: string;
  lines: OrderLine[];
}

/**
 * Ready-made household baskets (sign-up step 3 and "Change basket" on the home page). Priced from
 * the farms' weekly prices, so the total moves with the catalogue. Each clears the ₦20,000 minimum.
 * TODO(Phase 2): serve from the catalogue API so Ops can change them week to week.
 */
export const STARTER_BASKETS: readonly StarterBasket[] = [
  {
    id: 'soup-stew',
    name: 'Soup and stew basket',
    blurb: 'Everything for a pot of stew and a pot of efo riro.',
    lines: [
      { productId: 'p_1', quantity: 6 },
      { productId: 'p_2', quantity: 2 },
      { productId: 'p_4', quantity: 0.5 },
      { productId: 'p_6', quantity: 2 },
      { productId: 'p_7', quantity: 2 },
    ],
  },
  {
    id: 'greens',
    name: 'Weekly greens basket',
    blurb: 'Leaves, peppers and plantain for lighter cooking.',
    lines: [
      { productId: 'p_7', quantity: 6 },
      { productId: 'p_3', quantity: 6 },
      { productId: 'p_8', quantity: 3 },
      { productId: 'p_2', quantity: 2 },
      { productId: 'p_5', quantity: 3 },
    ],
  },
  {
    id: 'family',
    name: 'Family staples basket',
    blurb: 'The weekly basics for a family of four to six.',
    lines: [
      { productId: 'p_1', quantity: 4 },
      { productId: 'p_6', quantity: 2 },
      { productId: 'p_5', quantity: 4 },
      { productId: 'p_2', quantity: 1 },
      { productId: 'p_3', quantity: 2 },
    ],
  },
];

export const starterBasketById = (id: string | undefined) =>
  STARTER_BASKETS.find((b) => b.id === id);

/** Lines joined to products, with the basket total. */
export function starterBasketItems(basket: StarterBasket) {
  const items = basket.lines.flatMap((l) => {
    const product = productById(l.productId);
    return product
      ? [{ product, quantity: l.quantity, totalKobo: product.priceKobo * l.quantity }]
      : [];
  });
  return { items, totalKobo: items.reduce((sum, i) => sum + i.totalKobo, 0) };
}
