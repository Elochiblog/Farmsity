/**
 * Seed data taken from the Figma screens. Used until the API exists.
 * Produce photos live in src/assets/images/produce — replace with real Farmsity farmer/produce photos
 * (the brand brief forbids stock imagery).
 */
import efoTete from '@/assets/images/produce/efo-tete.webp';
import freshTatashe from '@/assets/images/produce/fresh-tatashe.webp';
import rodo from '@/assets/images/produce/rodo.webp';
import romaTomatoes from '@/assets/images/produce/roma-tomatoes.webp';
import ugu from '@/assets/images/produce/ugu.webp';
import whiteOnions from '@/assets/images/produce/white-onions.webp';
import yellowPlantain from '@/assets/images/produce/yellow-plantain.webp';
import type { Farmer, Product } from '@/types/catalogue.types';
import type { OrderDetail, OrderSummary } from '@/types/order.types';

export const farmers: Farmer[] = [
  {
    id: 'f_1',
    slug: 'mama-toyin-adeyemi',
    name: 'Mama Toyin Adeyemi',
    location: 'Abeokuta, Ogun State',
    yearsFarming: 14,
    rating: 4.9,
    ordersCount: 312,
    specialties: ['Tomatoes', 'Peppers'],
    verified: true,
    bio: "Mama Toyin has farmed tomatoes and peppers in Abeokuta for 14 years. Her produce is Farmsity's most re-ordered item — picked the same morning it ships.",
    produce: ['Roma Tomatoes', 'Tatashe', 'Scotch Bonnet'],
  },
  {
    id: 'f_2',
    slug: 'kamsi-obi',
    name: 'Kamsi Obi',
    location: 'Ijebu-Ode, Ogun State',
    yearsFarming: 11,
    rating: 4.8,
    ordersCount: 248,
    specialties: ['Leafy vegetables'],
    verified: true,
    bio: "Kamsi specialises in efo tete, spinach, and ugu. Every leaf is hand-sorted before collection. His spinach accounts for 40% of Farmsity's leafy vegetable sales.",
    produce: ['Efo Tete', 'Ugu (Pumpkin Leaf)', 'Ewedu'],
  },
  {
    id: 'f_3',
    slug: 'biodun-fashola',
    name: 'Biodun Fashola',
    location: 'Ibadan, Oyo State',
    yearsFarming: 9,
    rating: 4.7,
    ordersCount: 195,
    specialties: ['Plantain', 'Tubers'],
    verified: true,
    bio: 'Biodun grows plantain and yam on 8 acres outside Ibadan. He joined Farmsity to bypass the middlemen who had been underpaying him for years.',
    produce: ['Yellow Plantain', 'White Yam', 'Cassava'],
  },
  {
    id: 'f_4',
    slug: 'chinyere-nwosu',
    name: 'Chinyere Nwosu',
    location: 'Osogbo, Osun State',
    yearsFarming: 7,
    rating: 4.9,
    ordersCount: 287,
    specialties: ['Peppers', 'Onions'],
    verified: true,
    bio: "Chinyere grows tatashe, rodo, and onions across three plots in Osun State. She was Farmsity's first verified partner farmer in 2023.",
    produce: ['Scotch Bonnet', 'Tatashe', 'White Onions'],
  },
  {
    id: 'f_5',
    slug: 'aminu-bello',
    name: 'Aminu Bello',
    location: 'Ilorin, Kwara State',
    yearsFarming: 16,
    rating: 4.8,
    ordersCount: 231,
    specialties: ['Onions', 'Peppers'],
    verified: true,
    bio: 'Aminu runs a family onion farm outside Ilorin. His bulbs are field-cured for two weeks so they keep longer in your kitchen.',
    produce: ['Red Onions', 'White Onions', 'Tatashe'],
  },
  {
    id: 'f_6',
    slug: 'ngozi-eze',
    name: 'Ngozi Eze',
    location: 'Ikorodu, Lagos State',
    yearsFarming: 6,
    rating: 4.9,
    ordersCount: 176,
    specialties: ['Leafy vegetables'],
    verified: true,
    bio: "Ngozi's greenhouse in Ikorodu is the closest farm to Lagos Island on Farmsity. Her greens are cut and delivered within hours.",
    produce: ['Ugu (Pumpkin Leaf)', 'Waterleaf', 'Scent Leaf'],
  },
  {
    id: 'f_7',
    slug: 'segun-akinola',
    name: 'Segun Akinola',
    location: 'Ogbomoso, Oyo State',
    yearsFarming: 12,
    rating: 4.7,
    ordersCount: 158,
    specialties: ['Tubers'],
    verified: true,
    bio: 'Segun grows yam and cassava on rotated plots to keep his soil rich. Every tuber is graded by size before it ships.',
    produce: ['White Yam', 'Cassava', 'Sweet Potato'],
  },
  {
    id: 'f_8',
    slug: 'halima-yusuf',
    name: 'Halima Yusuf',
    location: 'Zaria, Kaduna State',
    yearsFarming: 10,
    rating: 4.8,
    ordersCount: 142,
    specialties: ['Tomatoes'],
    verified: true,
    bio: 'Halima leads a women-run tomato cooperative in Zaria. Farmsity orders give the cooperative steady income all season.',
    produce: ['Roma Tomatoes', 'Cherry Tomatoes'],
  },
  {
    id: 'f_9',
    slug: 'emeka-okafor',
    name: 'Emeka Okafor',
    location: 'Abakaliki, Ebonyi State',
    yearsFarming: 8,
    rating: 4.6,
    ordersCount: 119,
    specialties: ['Grains'],
    verified: true,
    bio: 'Emeka grows and destones local rice in Abakaliki. Each bag is milled to order and stone-free.',
    produce: ['Ofada Rice', 'Abakaliki Rice'],
  },
  {
    id: 'f_10',
    slug: 'folake-adebayo',
    name: 'Folake Adebayo',
    location: 'Epe, Lagos State',
    yearsFarming: 5,
    rating: 4.8,
    ordersCount: 97,
    specialties: ['Fruits'],
    verified: true,
    bio: 'Folake grows pineapples and plantain on her farm in Epe. She joined Farmsity to sell directly instead of waiting on market days.',
    produce: ['Pineapple', 'Yellow Plantain', 'Pawpaw'],
  },
];

/** Browse filter chips — `Product.category` must be one of these. */
export const produceCategories = [
  'Tomatoes & Peppers',
  'Leafy Greens',
  'Root Crops',
  'Tropical Fruits',
  'Grains & Seeds',
] as const;

export const products: Product[] = [
  {
    id: 'p_1',
    name: 'Roma Tomatoes',
    category: 'Tomatoes & Peppers',
    unit: 'kg',
    priceKobo: 180_000,
    stock: 'in_stock',
    farmerId: 'f_1',
    image: romaTomatoes,
    // TODO: replace with real photos of this product (placeholder shots for the gallery UI)
    gallery: [freshTatashe, efoTete, rodo],
    description:
      "Premium roma tomatoes sourced directly from Mama Toyin Adeyemi's farm in Abeokuta, Ogun State. Harvested to order on the morning of your delivery — maximum freshness, full traceability.",
  },
  {
    id: 'p_2',
    name: 'Fresh Tatashe',
    category: 'Tomatoes & Peppers',
    unit: 'kg',
    priceKobo: 220_000,
    stock: 'in_stock',
    farmerId: 'f_4',
    image: freshTatashe,
  },
  {
    id: 'p_3',
    name: 'Efo Tete',
    localName: 'Spinach',
    category: 'Leafy Greens',
    unit: 'bunch',
    priceKobo: 80_000,
    stock: 'in_stock',
    farmerId: 'f_2',
    image: efoTete,
  },
  {
    id: 'p_4',
    name: 'Rodo',
    localName: 'Scotch Bonnet',
    category: 'Tomatoes & Peppers',
    unit: 'kg',
    priceKobo: 350_000,
    stock: 'in_stock',
    farmerId: 'f_4',
    image: rodo,
  },
  {
    id: 'p_5',
    name: 'Yellow Plantain',
    category: 'Tropical Fruits',
    unit: 'hand',
    priceKobo: 120_000,
    stock: 'in_stock',
    farmerId: 'f_3',
    image: yellowPlantain,
  },
  {
    id: 'p_6',
    name: 'White Onions',
    category: 'Root Crops',
    unit: 'kg',
    priceKobo: 280_000,
    stock: 'low_stock',
    farmerId: 'f_4',
    image: whiteOnions,
  },
  {
    id: 'p_7',
    name: 'Ugu',
    localName: 'Pumpkin Leaf',
    category: 'Leafy Greens',
    unit: 'bunch',
    priceKobo: 60_000,
    stock: 'in_stock',
    farmerId: 'f_2',
    image: ugu,
  },
  {
    id: 'p_8',
    name: 'Green Bell Peppers',
    category: 'Tomatoes & Peppers',
    unit: 'kg',
    priceKobo: 150_000,
    stock: 'in_stock',
    farmerId: 'f_4',
    image: freshTatashe,
  },
];

export const buyerOrders: OrderSummary[] = [
  {
    id: 'FMS-00842',
    itemsCount: 4,
    totalKobo: 1_840_000,
    status: 'in_transit',
    placedAt: '2026-07-10',
    thumbnail: romaTomatoes,
  },
  {
    id: 'FMS-00831',
    itemsCount: 3,
    totalKobo: 2_420_000,
    status: 'delivered',
    placedAt: '2026-07-03',
    thumbnail: romaTomatoes,
  },
  {
    id: 'FMS-00819',
    itemsCount: 3,
    totalKobo: 1_160_000,
    status: 'delivered',
    placedAt: '2026-06-26',
    thumbnail: efoTete,
  },
  {
    id: 'FMS-00807',
    itemsCount: 3,
    totalKobo: 1_980_000,
    status: 'delivered',
    placedAt: '2026-06-19',
    thumbnail: freshTatashe,
  },
];

export const farmerById = (id: string) => farmers.find((f) => f.id === id);
export const productById = (id: string) => products.find((p) => p.id === id);

const RIDER = { name: 'Taiwo Adesanya', phone: '+2348031234567', rating: 4.9, deliveries: 340 };

/** Line items per order — quantities chosen so they add up to each order's `totalKobo`. */
const ORDER_EXTRAS: Record<string, Omit<OrderDetail, keyof OrderSummary>> = {
  'FMS-00842': {
    lines: [
      { productId: 'p_1', quantity: 3 },
      { productId: 'p_2', quantity: 2 },
      { productId: 'p_3', quantity: 2 },
      { productId: 'p_4', quantity: 2 },
    ],
    address: '12 Admiralty Way, Lekki Phase 1',
    deliveryWindow: '9am – 11am',
    deliveryKobo: 0,
    rider: RIDER,
  },
  'FMS-00831': {
    lines: [
      { productId: 'p_1', quantity: 4 },
      { productId: 'p_4', quantity: 4 },
      { productId: 'p_7', quantity: 5 },
    ],
    address: '12 Admiralty Way, Lekki Phase 1',
    deliveryWindow: '7am – 9am',
    deliveryKobo: 0,
    rider: RIDER,
  },
  'FMS-00819': {
    lines: [
      { productId: 'p_3', quantity: 2 },
      { productId: 'p_4', quantity: 2 },
      { productId: 'p_7', quantity: 5 },
    ],
    address: '12 Admiralty Way, Lekki Phase 1',
    deliveryWindow: '11am – 1pm',
    deliveryKobo: 0,
    rider: RIDER,
  },
  'FMS-00807': {
    lines: [
      { productId: 'p_2', quantity: 3 },
      { productId: 'p_1', quantity: 4 },
      { productId: 'p_5', quantity: 5 },
    ],
    address: '12 Admiralty Way, Lekki Phase 1',
    deliveryWindow: '9am – 11am',
    deliveryKobo: 0,
    rider: RIDER,
  },
};

/** Attach products (and a thumbnail) to an order's lines — used for mock and browser-placed orders. */
export function resolveOrder(order: OrderDetail) {
  const items = order.lines.flatMap((l) => {
    const product = productById(l.productId);
    return product
      ? [{ product, quantity: l.quantity, lineTotalKobo: product.priceKobo * l.quantity }]
      : [];
  });
  return { ...order, thumbnail: order.thumbnail ?? items[0]?.product.image, items };
}
export type ResolvedOrder = ReturnType<typeof resolveOrder>;

/** Mock order by ID with items resolved. Undefined for unknown IDs. */
export function getOrder(id: string) {
  const summary = buyerOrders.find((o) => o.id === id);
  const extras = ORDER_EXTRAS[id];
  if (!summary || !extras) return undefined;
  return resolveOrder({ ...summary, ...extras });
}

/** Lifetime buyer stats, derived from order history (the API will return these). */
export function buyerStats() {
  const orders = buyerOrders.filter((o) => o.status !== 'cancelled');
  const farmerIds = new Set(
    orders.flatMap((o) => getOrder(o.id)?.items.map((i) => i.product.farmerId) ?? []),
  );
  return {
    totalSpentKobo: orders.reduce((sum, o) => sum + o.totalKobo, 0),
    ordersPlaced: orders.length,
    farmersSupported: farmerIds.size,
  };
}

/** Detail-page copy — uses the product's own description, else a farmer-sourced default. */
export function productDescription(product: Product) {
  if (product.description) return product.description;
  const farmer = farmerById(product.farmerId);
  const name = product.localName ? `${product.name} (${product.localName})` : product.name;
  return farmer
    ? `Fresh ${name.toLowerCase()} sourced directly from ${farmer.name}'s farm in ${farmer.location}. Harvested to order on the morning of your delivery — maximum freshness, full traceability.`
    : `Fresh ${name.toLowerCase()}, harvested to order on the morning of your delivery.`;
}

/** Paged farmer list — same shape the API will return (`GET /farmers?page=&pageSize=`). */
export function getFarmersPage(page: number, pageSize: number) {
  const total = farmers.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pageCount);
  const start = (current - 1) * pageSize;
  return { items: farmers.slice(start, start + pageSize), total, page: current, pageCount };
}
