/**
 * What buyers pick at the end of sign-up ("your staples" / "starter basket"). Items with a
 * `productId` are in the catalogue today: they become the business's standing order or go straight
 * into a household's basket. The rest are kept on the account for Ops to source.
 */
export interface StapleItem {
  id: string;
  name: string;
  /** Singular; formatQuantity() pluralises ("15 tubers") */
  unit: string;
  /** Business default, per week */
  business: number;
  /** Household default for 3 to 4 people (0 = not in the starter basket) */
  home: number;
  productId?: string;
}

export const STAPLES: readonly StapleItem[] = [
  { id: 'tomatoes', name: 'Fresh tomatoes', unit: 'kg', business: 20, home: 3, productId: 'p_1' },
  { id: 'tatashe', name: 'Tatashe', unit: 'kg', business: 8, home: 1, productId: 'p_2' },
  { id: 'shombo', name: 'Shombo', unit: 'kg', business: 5, home: 0 },
  { id: 'ata-rodo', name: 'Ata rodo', unit: 'kg', business: 3, home: 1, productId: 'p_4' },
  { id: 'onions', name: 'Onions', unit: 'kg', business: 12, home: 2, productId: 'p_6' },
  { id: 'yam', name: 'Yam', unit: 'tuber', business: 15, home: 2 },
];

/** Offered under "Add greens, plantain and more" */
export const MORE_STAPLES: readonly StapleItem[] = [
  { id: 'ugu', name: 'Ugu', unit: 'bunch', business: 4, home: 2, productId: 'p_7' },
  { id: 'efo-tete', name: 'Efo tete', unit: 'bunch', business: 4, home: 2, productId: 'p_3' },
  { id: 'plantain', name: 'Plantain', unit: 'hand', business: 6, home: 1, productId: 'p_5' },
  {
    id: 'bell-peppers',
    name: 'Green bell peppers',
    unit: 'kg',
    business: 3,
    home: 1,
    productId: 'p_8',
  },
];

export const ALL_STAPLES = [...STAPLES, ...MORE_STAPLES];
export const stapleById = (id: string) => ALL_STAPLES.find((s) => s.id === id);

/** How many people a household cooks for — scales the starter basket */
export const HOUSEHOLD_SIZES = ['1 to 2', '3 to 4', '5 or more'] as const;
export type HouseholdSize = (typeof HOUSEHOLD_SIZES)[number];
const HOME_SCALE: Record<HouseholdSize, number> = { '1 to 2': 0.5, '3 to 4': 1, '5 or more': 1.5 };

/** Starting quantities for the staples step (business list, or a household basket sized to the home). */
export function defaultStaples(
  kind: 'business' | 'home',
  size: HouseholdSize = '3 to 4',
): { id: string; quantity: number }[] {
  return STAPLES.filter((s) => s[kind] > 0).map((s) => ({
    id: s.id,
    quantity: kind === 'home' ? Math.max(1, Math.round(s.home * HOME_SCALE[size])) : s.business,
  }));
}

/** Staples that are in the catalogue → order lines (the rest are sourced by Ops). */
export function stapleLines(items: readonly { id: string; quantity: number }[]) {
  return items.flatMap(({ id, quantity }) => {
    const productId = stapleById(id)?.productId;
    return productId && quantity > 0 ? [{ productId, quantity }] : [];
  });
}
