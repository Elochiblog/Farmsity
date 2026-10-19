/**
 * DEMO meal planner — keyword-matches known Nigerian dishes to catalogue products.
 * Replace `generatePlan` with the AI endpoint (`POST /planner`) once it exists; keep the return shape.
 */

export interface PlanItem {
  name: string;
  /** Whole units of the product's unit (kg / bunch) — basket quantities are integers */
  quantity: number;
  /** Catalogue product id; undefined = not sold on Farmsity yet (pantry / other shop) */
  productId?: string;
  note?: string;
}

export interface Plan {
  dishes: string[];
  servings: number;
  items: PlanItem[];
}

interface Recipe {
  dish: string;
  keywords: string[];
  /** Quantities for 4 servings */
  items: PlanItem[];
}

const RECIPES: Recipe[] = [
  {
    dish: 'Jollof Rice',
    keywords: ['jollof'],
    items: [
      { name: 'Roma Tomatoes', quantity: 2, productId: 'p_1' },
      { name: 'Fresh Tatashe', quantity: 1, productId: 'p_2' },
      { name: 'Rodo (Scotch Bonnet)', quantity: 1, productId: 'p_4' },
      { name: 'Long-grain parboiled rice', quantity: 1, note: '1 kg' },
      { name: 'Onions', quantity: 1, note: '2 medium' },
    ],
  },
  {
    dish: 'Egusi Soup',
    keywords: ['egusi'],
    items: [
      { name: 'Efo Tete (Spinach)', quantity: 2, productId: 'p_3' },
      { name: 'Rodo (Scotch Bonnet)', quantity: 1, productId: 'p_4' },
      { name: 'Fresh Tatashe', quantity: 1, productId: 'p_2' },
      { name: 'Ground egusi', quantity: 1, note: '2 cups' },
      { name: 'Palm oil', quantity: 1, note: '½ cup' },
    ],
  },
  {
    dish: 'Pounded Yam',
    keywords: ['pounded yam', 'iyan'],
    items: [{ name: 'Yam flour or white yam', quantity: 1, note: '1 tuber' }],
  },
  {
    dish: 'Efo Riro',
    keywords: ['efo riro', 'efo'],
    items: [
      { name: 'Efo Tete (Spinach)', quantity: 3, productId: 'p_3' },
      { name: 'Fresh Tatashe', quantity: 1, productId: 'p_2' },
      { name: 'Rodo (Scotch Bonnet)', quantity: 1, productId: 'p_4' },
      { name: 'Roma Tomatoes', quantity: 1, productId: 'p_1' },
      { name: 'Iru (locust beans)', quantity: 1, note: '2 tbsp' },
    ],
  },
  {
    dish: 'Pepper Soup',
    keywords: ['pepper soup'],
    items: [
      { name: 'Rodo (Scotch Bonnet)', quantity: 1, productId: 'p_4' },
      { name: 'Goat meat or catfish', quantity: 1, note: '1 kg' },
      { name: 'Pepper soup spice', quantity: 1, note: '2 tbsp' },
    ],
  },
  {
    dish: 'Moi Moi',
    keywords: ['moi moi', 'moimoi', 'moin moin'],
    items: [
      { name: 'Fresh Tatashe', quantity: 1, productId: 'p_2' },
      { name: 'Rodo (Scotch Bonnet)', quantity: 1, productId: 'p_4' },
      { name: 'Honey beans', quantity: 1, note: '3 cups' },
    ],
  },
  {
    dish: 'Vegetable Stir Fry',
    keywords: ['stir fry', 'stir-fry', 'vegetable'],
    items: [
      { name: 'Fresh Tatashe', quantity: 1, productId: 'p_2' },
      { name: 'Efo Tete (Spinach)', quantity: 1, productId: 'p_3' },
      { name: 'Roma Tomatoes', quantity: 1, productId: 'p_1' },
      { name: 'Carrots & green beans', quantity: 1, note: '500 g' },
    ],
  },
];

/** One-tap ideas shown under the input. */
export const plannerSuggestions = [
  { emoji: '🍚', label: 'Jollof Rice for 4' },
  { emoji: '🥣', label: 'Egusi Soup + Pounded Yam' },
  { emoji: '🌿', label: 'Efo Riro' },
  { emoji: '🌶️', label: 'Pepper Soup' },
  { emoji: '🫘', label: 'Moi Moi' },
  { emoji: '🥦', label: 'Vegetable Stir Fry' },
] as const;

/** Returns null when no dish is recognised. */
export function generatePlan(prompt: string): Plan | null {
  const text = prompt.toLowerCase();
  const matched = RECIPES.filter((r) => r.keywords.some((k) => text.includes(k)));
  if (matched.length === 0) return null;

  const servings = Math.min(
    Math.max(Number(text.match(/(\d+)\s*(people|persons|pax)?/)?.[1]) || 4, 1),
    50,
  );
  const scale = Math.ceil(servings / 4);

  // Merge duplicate ingredients across dishes (e.g. Rodo in Jollof + Egusi).
  const merged = new Map<string, PlanItem>();
  for (const r of matched) {
    for (const item of r.items) {
      const key = item.productId ?? item.name;
      const prev = merged.get(key);
      const qty = item.quantity * scale;
      merged.set(
        key,
        prev ? { ...prev, quantity: prev.quantity + qty } : { ...item, quantity: qty },
      );
    }
  }

  return { dishes: matched.map((r) => r.dish), servings, items: [...merged.values()] };
}
