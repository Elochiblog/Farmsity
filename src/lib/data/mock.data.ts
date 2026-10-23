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
import type { FlagOutcome } from '@/lib/admin/useQualityFlags';
import { paginate } from '@/lib/utils/paginate';
import type { AccountType, Role } from '@/types/auth.types';
import type { Farmer, Product } from '@/types/catalogue.types';
import type { OrderDetail, OrderLine, OrderSummary } from '@/types/order.types';

export const farmers: Farmer[] = [
  {
    id: 'f_1',
    slug: 'mama-toyin-adeyemi',
    name: 'Mama Toyin Adeyemi',
    location: 'Abeokuta, Ogun State',
    phone: '+2348010000001',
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
    phone: '+2348031230002',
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
    phone: '+2348031230003',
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
    phone: '+2348031230004',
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
    phone: '+2348031230005',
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
    phone: '+2348031230006',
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
    phone: '+2348031230007',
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
    phone: '+2348031230008',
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
    phone: '+2348031230009',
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
    phone: '+2348031230010',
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
    farmerId: 'f_1',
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
    farmerId: 'f_1',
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

/* ── Business account orders (bulk, early delivery) ─────────────── */

const BUSINESS_ADDRESS = '14 Allen Avenue, Ikeja';
const BUSINESS_ORDERS: (Pick<OrderSummary, 'id' | 'status' | 'placedAt'> & {
  lines: OrderLine[];
})[] = [
  {
    id: 'FMS-V0421',
    status: 'confirmed',
    placedAt: '2026-07-14',
    lines: [
      { productId: 'p_1', quantity: 12 },
      { productId: 'p_4', quantity: 4 },
      { productId: 'p_6', quantity: 6 },
      { productId: 'p_7', quantity: 10 },
      { productId: 'p_2', quantity: 5 },
      { productId: 'p_3', quantity: 8 },
    ],
  },
  {
    id: 'FMS-V0418',
    status: 'delivered',
    placedAt: '2026-07-11',
    lines: [
      { productId: 'p_1', quantity: 10 },
      { productId: 'p_4', quantity: 3 },
      { productId: 'p_6', quantity: 5 },
      { productId: 'p_8', quantity: 4 },
      { productId: 'p_5', quantity: 6 },
    ],
  },
  {
    id: 'FMS-V0415',
    status: 'delivered',
    placedAt: '2026-07-08',
    lines: [
      { productId: 'p_1', quantity: 12 },
      { productId: 'p_2', quantity: 6 },
      { productId: 'p_4', quantity: 4 },
      { productId: 'p_7', quantity: 12 },
      { productId: 'p_3', quantity: 6 },
      { productId: 'p_6', quantity: 4 },
    ],
  },
];

for (const o of BUSINESS_ORDERS) {
  ORDER_EXTRAS[o.id] = {
    lines: o.lines,
    address: BUSINESS_ADDRESS,
    deliveryWindow: '5am – 7am',
    deliveryKobo: 0,
    rider: o.status === 'confirmed' ? undefined : RIDER,
  };
}

/** Business order history — totals derived from the lines so the detail page always adds up. */
export const businessOrders: OrderSummary[] = BUSINESS_ORDERS.map(({ lines, ...o }) => ({
  ...o,
  itemsCount: lines.length,
  totalKobo: lines.reduce(
    (sum, l) => sum + (productById(l.productId)?.priceKobo ?? 0) * l.quantity,
    0,
  ),
  thumbnail: productById(lines[0].productId)?.image,
}));

/** Business "Quick Reorder": their regular items at their usual quantities. */
export const businessQuickReorder: OrderLine[] = [
  { productId: 'p_1', quantity: 12 },
  { productId: 'p_4', quantity: 4 },
  { productId: 'p_6', quantity: 6 },
  { productId: 'p_7', quantity: 3 },
];

/* ── Business invoices (Net-30) ─────────────────────────────────── */

export interface Invoice {
  id: string;
  issuedAt: string; // ISO date
  dueAt: string;
  status: 'paid' | 'unpaid';
  /** Lines add up to the invoice total (negative = discount) */
  lines: { label: string; amountKobo: number }[];
}

export const invoiceTotal = (inv: Invoice) => inv.lines.reduce((sum, l) => sum + l.amountKobo, 0);

export const businessInvoices: Invoice[] = [
  {
    id: 'INV-001',
    issuedAt: '2026-07-01',
    dueAt: '2026-07-31',
    status: 'unpaid',
    lines: [
      { label: 'Produce orders · June (28 orders)', amountKobo: 28_888_900 },
      { label: 'Premium bulk discount (10%)', amountKobo: -2_888_900 },
      { label: 'Premium plan · July', amountKobo: 2_400_000 },
    ],
  },
  {
    id: 'INV-002',
    issuedAt: '2026-06-01',
    dueAt: '2026-06-30',
    status: 'paid',
    lines: [
      { label: 'Produce orders · May (22 orders)', amountKobo: 21_722_200 },
      { label: 'Premium bulk discount (10%)', amountKobo: -2_172_200 },
      { label: 'Premium plan · June', amountKobo: 2_400_000 },
    ],
  },
  {
    id: 'INV-003',
    issuedAt: '2026-05-01',
    dueAt: '2026-05-31',
    status: 'paid',
    lines: [
      { label: 'Produce orders · April (19 orders)', amountKobo: 19_355_600 },
      { label: 'Premium bulk discount (10%)', amountKobo: -1_935_600 },
      { label: 'Premium plan · May', amountKobo: 2_400_000 },
    ],
  },
];

export const invoiceById = (id: string) => businessInvoices.find((i) => i.id === id);

/* ── Farmer portal (signed-in farmer = f_1, Mama Toyin) ─────────── */

export interface FarmerIncomingOrder {
  id: string;
  productId: string;
  quantity: number;
  buyer: string;
  /** Delivery slot at the buyer */
  due: string;
  /** Latest harvest time so the rider can collect */
  harvestBy: string;
  /** Waiting for the farmer to accept (otherwise already accepted) */
  isNew?: boolean;
}

export const farmerIncomingOrders: FarmerIncomingOrder[] = [
  {
    id: 'ORD-2841',
    productId: 'p_1',
    quantity: 8,
    buyer: 'Adaeze O.',
    due: 'Tomorrow 7am',
    harvestBy: 'Tomorrow 5am',
    isNew: true,
  },
  {
    id: 'ORD-2840',
    productId: 'p_4',
    quantity: 2,
    buyer: 'Mama Caro Catering',
    due: 'Tomorrow 7am',
    harvestBy: 'Tomorrow 5am',
    isNew: true,
  },
  {
    id: 'ORD-2838',
    productId: 'p_1',
    quantity: 12,
    buyer: 'Tunde B.',
    due: 'Thu 7am',
    harvestBy: 'Thu 5am',
  },
  {
    id: 'ORD-2836',
    productId: 'p_2',
    quantity: 6,
    buyer: 'Mama Caro Catering',
    due: 'Thu 9am',
    harvestBy: 'Thu 7am',
  },
];

export interface FarmerPastOrder {
  id: string;
  productId: string;
  quantity: number;
  buyer: string;
  deliveredAt: string; // ISO date
  /** Buyer's rating, 1–5 */
  rating?: number;
  /** Quality issue resolved with a partial refund */
  issue?: { note: string; refundKobo: number };
}

export const farmerOrderHistory: FarmerPastOrder[] = [
  {
    id: 'ORD-2829',
    productId: 'p_1',
    quantity: 10,
    buyer: 'Adaeze O.',
    deliveredAt: '2026-07-09',
    rating: 5,
  },
  {
    id: 'ORD-2825',
    productId: 'p_4',
    quantity: 3,
    buyer: 'Mama Caro Catering',
    deliveredAt: '2026-07-08',
    rating: 5,
  },
  {
    id: 'ORD-2819',
    productId: 'p_2',
    quantity: 4,
    buyer: 'Tunde B.',
    deliveredAt: '2026-07-06',
    rating: 4,
  },
  {
    id: 'ORD-2811',
    productId: 'p_1',
    quantity: 6,
    buyer: 'Bola K.',
    deliveredAt: '2026-07-03',
    rating: 3,
    issue: { note: '1 kg arrived soft', refundKobo: 180_000 },
  },
  {
    id: 'ORD-2804',
    productId: 'p_1',
    quantity: 15,
    buyer: 'Mama Caro Catering',
    deliveredAt: '2026-07-01',
    rating: 5,
  },
];

export interface Payout {
  id: string;
  paidAt: string; // ISO date
  orders: number;
  amountKobo: number;
  status: 'paid' | 'processing';
}

/** Weekly payouts: escrow is released once buyers confirm delivery. */
export const farmerPayouts: Payout[] = [
  { id: 'PAY-07-10', paidAt: '2026-07-10', orders: 3, amountKobo: 2_140_000, status: 'processing' },
  { id: 'PAY-07-03', paidAt: '2026-07-03', orders: 5, amountKobo: 3_480_000, status: 'paid' },
  { id: 'PAY-06-26', paidAt: '2026-06-26', orders: 4, amountKobo: 1_260_000, status: 'paid' },
  { id: 'PAY-06-19', paidAt: '2026-06-19', orders: 6, amountKobo: 1_890_000, status: 'paid' },
  { id: 'PAY-06-12', paidAt: '2026-06-12', orders: 5, amountKobo: 1_120_000, status: 'paid' },
  { id: 'PAY-06-05', paidAt: '2026-06-05', orders: 4, amountKobo: 830_000, status: 'paid' },
];

/** Earnings per month this year; the last month is the current one. */
export const farmerMonthlyEarnings = [
  { month: 'Feb', kobo: 2_800_000 },
  { month: 'Mar', kobo: 3_500_000 },
  { month: 'Apr', kobo: 4_150_000 },
  { month: 'May', kobo: 3_800_000 },
  { month: 'Jun', kobo: 5_100_000 },
  { month: 'Jul', kobo: 6_340_000 },
];

export const farmerMonthSummary = {
  label: 'July 2026',
  ordersFulfilled: 28,
  earningsKobo: 6_340_000,
  pendingKobo: 2_140_000,
  rating: 4.9,
  ordersToday: 5,
  partnerSince: '2024-01-15',
};

/* ── Admin / Farmsity Ops ───────────────────────────────────────── */

export const adminStats = {
  ordersToday: 47,
  gmvMonthKobo: 2_460_000_000,
};

export type FlagSeverity = 'high' | 'medium' | 'low';

export interface QualityFlag {
  id: string;
  farmerId: string;
  orderId: string;
  buyer: string;
  /** "Plantain" */
  product: string;
  /** "Unripe batch" */
  issue: string;
  /** What the buyer said when they reported it */
  note: string;
  reported: string;
  severity: FlagSeverity;
  /** Order value in kobo, for refund decisions */
  orderKobo: number;
  /** Already closed before this session (the API will return the outcome) */
  outcome?: FlagOutcome;
}

/** "Plantain — Unripe batch" */
export const flagTitle = (f: Pick<QualityFlag, 'product' | 'issue'>) => `${f.product} — ${f.issue}`;

/** Flags raised by buyers at delivery confirmation (open and recently resolved). */
export const qualityFlags: QualityFlag[] = [
  {
    id: 'QF-118',
    farmerId: 'f_3',
    orderId: 'FMS-00851',
    buyer: 'Mama Caro Catering',
    product: 'Plantain',
    issue: 'Unripe batch',
    note: '3 of the 5 hands were still green and hard — not usable for today’s menu.',
    reported: 'Today 09:14',
    severity: 'medium',
    orderKobo: 1_250_000,
  },
  {
    id: 'QF-117',
    farmerId: 'f_4',
    orderId: 'FMS-00846',
    buyer: 'Adaeze Okonkwo',
    product: 'Fresh Tatashe',
    issue: 'Weight discrepancy',
    note: 'Ordered 2 kg of tatashe, scale shows about 1.7 kg.',
    reported: 'Yesterday',
    severity: 'low',
    orderKobo: 640_000,
  },
  {
    id: 'QF-112',
    farmerId: 'f_1',
    orderId: 'FMS-00815',
    buyer: 'Tunde Bakare',
    product: 'Roma Tomatoes',
    issue: 'Off smell',
    note: 'Strong fermentation smell on arrival. The full batch was affected.',
    reported: '8 Jul 2026',
    severity: 'high',
    orderKobo: 1_080_000,
    outcome: { resolution: 'full_refund', refundKobo: 1_080_000 },
  },
];

/** Everyone with an account: buyers (household + business), farmers and Ops. */
export interface PlatformUser {
  id: string;
  /** The person (for business accounts, the contact) */
  name: string;
  businessName?: string;
  role: Role;
  accountType?: AccountType; // buyers only
  phone?: string;
  location?: string;
  /** ISO date; missing for sign-ups made before dates were recorded */
  joinedAt?: string;
  /** Farmers: false until the field visit + quality check are done */
  verified?: boolean;
}

const FARMER_JOINED: Record<string, string> = {
  f_1: '2024-01-15',
  f_2: '2024-02-03',
  f_3: '2024-03-11',
  f_4: '2024-03-28',
  f_5: '2024-05-06',
  f_6: '2024-06-19',
  f_7: '2024-08-02',
  f_8: '2024-10-14',
  f_9: '2025-01-21',
  f_10: '2025-04-09',
};

/**
 * Seed accounts — the people the rest of the mock data refers to (orders, flags, sessions).
 * TODO(Phase 4): GET /admin/users replaces this list (see lib/admin/useUsers).
 */
export const platformUsers: PlatformUser[] = [
  ...farmers.map((f) => ({
    id: f.id,
    name: f.name,
    role: 'farmer' as const,
    phone: f.phone,
    location: f.location,
    joinedAt: FARMER_JOINED[f.id],
    verified: f.verified,
  })),
  {
    id: 'c_1',
    name: 'Adaeze Okonkwo',
    role: 'buyer',
    accountType: 'household',
    phone: '+2348012345678',
    location: 'Lekki Phase 1',
    joinedAt: '2024-01-15',
  },
  {
    id: 'b_1',
    name: 'Caroline Eze',
    businessName: 'Mama Caro Catering',
    role: 'buyer',
    accountType: 'business',
    phone: '+2348010000003',
    location: 'Ikeja, Lagos',
    joinedAt: '2024-03-02',
  },
  {
    id: 'c_2',
    name: 'Tunde Bakare',
    role: 'buyer',
    accountType: 'household',
    phone: '+2348025550142',
    location: 'Surulere',
    joinedAt: '2024-06-08',
  },
  {
    id: 'c_3',
    name: 'Bola Kareem',
    role: 'buyer',
    accountType: 'household',
    phone: '+2348095550187',
    location: 'Yaba',
    joinedAt: '2025-02-17',
  },
  {
    id: 'a_1',
    name: 'Farmsity Ops',
    role: 'admin',
    phone: '+2348010000002',
    location: 'Lagos',
    joinedAt: '2023-11-01',
  },
];

/** Every buyer order, household and business, as Ops sees it (newest first). */
export type AdminOrder = OrderSummary & { customer: string; accountType: AccountType };

export const adminOrders: AdminOrder[] = [
  ...buyerOrders.map((o) => ({
    ...o,
    customer: 'Adaeze Okonkwo',
    accountType: 'household' as const,
  })),
  ...businessOrders.map((o) => ({
    ...o,
    customer: 'Mama Caro Catering',
    accountType: 'business' as const,
  })),
].sort((a, b) => b.placedAt.localeCompare(a.placedAt));

export const adminOrderById = (id: string) => adminOrders.find((o) => o.id === id);

/** Onboarding: documents checked → field visit → Farmsity Verified. */
export type ApplicantStage = 'doc_review' | 'field_visit' | 'approved';

export interface FarmerApplicant {
  id: string;
  name: string;
  location: string;
  specialty: string;
  phone: string; // E.164
  yearsFarming: number;
  acreage: string;
  appliedAt: string; // ISO date
  stage: ApplicantStage;
}

export const farmerApplicants: FarmerApplicant[] = [
  {
    id: 'APP-031',
    name: 'Emeka Okafor',
    location: 'Sango-Otta, Ogun',
    specialty: 'Cassava & Yam',
    phone: '+2348031112233',
    yearsFarming: 12,
    acreage: '4 hectares',
    appliedAt: '2026-07-02',
    stage: 'field_visit',
  },
  {
    id: 'APP-030',
    name: 'Ngozi Adamma',
    location: 'Ede, Osun',
    specialty: 'Leafy Greens',
    phone: '+2348052223344',
    yearsFarming: 6,
    acreage: '1.5 hectares',
    appliedAt: '2026-06-28',
    stage: 'doc_review',
  },
  {
    id: 'APP-027',
    name: 'Fola Adeyemi',
    location: 'Sagamu, Ogun',
    specialty: 'Tomatoes',
    phone: '+2348073334455',
    yearsFarming: 9,
    acreage: '2.5 hectares',
    appliedAt: '2026-06-20',
    stage: 'approved',
  },
];

/** Today's orders by stage. "Issues" is the open quality flags count. */
export const orderPipeline = {
  pendingHarvest: 14,
  inTransit: 8,
  deliveredToday: 23,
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
  const summary = [...buyerOrders, ...businessOrders].find((o) => o.id === id);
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
  return paginate(farmers, page, pageSize);
}
