/**
 * Seed data taken from the Figma screens. Used until the API exists.
 * Produce photos live in src/assets/images/produce: Pexels stock (general captions only) until we have
 * our own from farm visits.
 */
import type { FieldVisitValues } from '@/lib/validations/admin.schema';
import efoTete from '@/assets/images/produce/efo-tete.webp';
import freshTatashe from '@/assets/images/produce/fresh-tatashe.webp';
import rodo from '@/assets/images/produce/pexels-rodo.webp';
import tatashe from '@/assets/images/produce/pexels-tatashe.webp';
import romaTomatoes from '@/assets/images/produce/pexels-tomatoes.webp';
import ugu from '@/assets/images/produce/pexels-ugu.webp';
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
    visitedOn: '2026-11-12',
    bio: 'Mama Toyin has farmed tomatoes and peppers in Abeokuta for 14 years.',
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
    visitedOn: '2026-11-14',
    bio: 'Kamsi grows efo tete, spinach and ugu, and sorts every bunch by hand.',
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
    visitedOn: '2026-11-19',
    bio: 'Biodun grows plantain and yam on 8 acres outside Ibadan.',
    produce: ['Yellow Plantain', 'White Yam', 'Cassava'],
  },
  {
    id: 'f_4',
    slug: 'chinyere-nwosu',
    name: 'Chinyere Nwosu',
    location: 'Saki, Oyo State',
    phone: '+2348031230004',
    yearsFarming: 7,
    rating: 4.9,
    ordersCount: 287,
    specialties: ['Peppers', 'Onions'],
    verified: true,
    visitedOn: '2026-11-21',
    bio: 'Chinyere grows tatashe, rodo and onions across three plots near Saki.',
    produce: ['Scotch Bonnet', 'Tatashe', 'White Onions'],
  },
  {
    id: 'f_5',
    slug: 'aminu-bello',
    name: 'Aminu Bello',
    location: 'Iseyin, Oyo State',
    phone: '+2348031230005',
    yearsFarming: 16,
    rating: 4.8,
    ordersCount: 231,
    specialties: ['Onions', 'Peppers'],
    verified: true,
    visitedOn: '2026-11-26',
    bio: 'Aminu runs a family onion farm outside Iseyin. His bulbs are field-cured for two weeks so they keep longer.',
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
    visitedOn: '2026-12-01',
    bio: 'Ngozi grows ugu, waterleaf and scent leaf in a greenhouse in Ikorodu.',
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
    visitedOn: '2026-12-03',
    bio: 'Segun grows yam and cassava on rotated plots to keep his soil rich. Every tuber is graded by size before it ships.',
    produce: ['White Yam', 'Cassava', 'Sweet Potato'],
  },
  {
    id: 'f_8',
    slug: 'halima-yusuf',
    name: 'Halima Yusuf',
    location: 'Ifo, Ogun State',
    phone: '+2348031230008',
    yearsFarming: 10,
    rating: 4.8,
    ordersCount: 142,
    specialties: ['Tomatoes'],
    verified: true,
    visitedOn: '2026-12-05',
    bio: 'Halima leads a women-run tomato cooperative in Ifo.',
    produce: ['Roma Tomatoes', 'Cherry Tomatoes'],
  },
  {
    id: 'f_9',
    slug: 'emeka-okafor',
    name: 'Emeka Okafor',
    location: 'Ofada, Ogun State',
    phone: '+2348031230009',
    yearsFarming: 8,
    rating: 4.6,
    ordersCount: 119,
    specialties: ['Grains'],
    verified: true,
    visitedOn: '2026-12-08',
    bio: 'Emeka grows and destones Ofada rice. Each bag is milled to order.',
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
    visitedOn: '2026-12-10',
    bio: 'Folake grows pineapples and plantain on her farm in Epe.',
    produce: ['Pineapple', 'Yellow Plantain', 'Pawpaw'],
  },
  {
    id: 'f_11',
    slug: 'tunde-bakare',
    name: 'Tunde Bakare',
    location: 'Odeda, Ogun State',
    phone: '+2348031230011',
    yearsFarming: 9,
    rating: 0,
    ordersCount: 0,
    specialties: ['Poultry', 'Eggs'],
    verified: true,
    visitedOn: '2026-12-12',
    bio: 'Tunde raises broilers and layers on a farm outside Odeda.',
    produce: [],
    raises: ['poultry', 'eggs'],
  },
  {
    id: 'f_12',
    slug: 'bisi-alade',
    name: 'Bisi Alade',
    location: 'Ikenne, Ogun State',
    phone: '+2348031230012',
    yearsFarming: 7,
    rating: 0,
    ordersCount: 0,
    specialties: ['Catfish', 'Goats'],
    verified: true,
    visitedOn: '2026-12-15',
    bio: 'Bisi farms catfish in earthen ponds and keeps a small herd of goats near Ikenne.',
    produce: [],
    raises: ['fish', 'goats'],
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
    harvestDay: 'Tue',
    grade: 'A',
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
    harvestDay: 'Tue',
    grade: 'A',
    farmerId: 'f_1',
    image: tatashe,
  },
  {
    id: 'p_3',
    name: 'Efo Tete',
    localName: 'Spinach',
    category: 'Leafy Greens',
    unit: 'bunch',
    priceKobo: 80_000,
    stock: 'in_stock',
    harvestDay: 'Fri',
    grade: 'A',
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
    harvestDay: 'Tue',
    grade: 'A',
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
    harvestDay: 'Fri',
    grade: 'B',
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
    harvestDay: 'Fri',
    grade: 'A',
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
    harvestDay: 'Fri',
    grade: 'A',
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
    harvestDay: 'Tue',
    grade: 'B',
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

/** Demo kitchen's delivery address (checkout default, order history). */
export const BUSINESS_ADDRESS = '14 Allen Avenue, Ikeja';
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
    deliveredAt: o.status === 'delivered' ? `${o.placedAt}T07:42:00+01:00` : undefined,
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

/** The business's account manager (business home, kitchen setup). TODO: from the account API. */
export const accountManager = { name: 'Tolu A.', phone: '+2348030000202' };

/** This week's farm prices against last week's (business home). `fromKobo` = last week. */
export const priceChanges: { productId: string; fromKobo: number }[] = [
  { productId: 'p_1', fromKobo: 165_000 },
  { productId: 'p_2', fromKobo: 240_000 },
  { productId: 'p_6', fromKobo: 280_000 },
];

/** Month to date for the business home card (the billing API will return this). */
export const businessMonthToDate = {
  spendKobo: 28_400_000,
  serviceFeesKobo: 1_420_000,
  creditsKobo: 360_000,
};

/** Delivery issues raised at the receiving check and how they were settled. */
export const businessIssues: {
  id: string;
  orderId: string;
  title: string;
  detail: string;
  status: 'credited' | 'reviewing';
}[] = [
  {
    id: 'iss_2',
    orderId: 'FMS-V0418',
    title: 'Yellow plantain soft',
    detail: 'Photo sent · Ops reviewing',
    status: 'reviewing',
  },
  {
    id: 'iss_1',
    orderId: 'FMS-V0415',
    title: 'Roma tomatoes 2 kg short',
    detail: 'Credited to your next invoice',
    status: 'credited',
  },
];

/** Business "Quick Reorder": their regular items at their usual quantities. */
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

/** Where f_1 drops off her harvest the day before each delivery. */
export const farmerClusterPoint = 'Odeda cluster point';

/** DEMO field officer who visits new farms. TODO(Phase 4): from the applicant's assigned officer. */
export const fieldOfficer = { name: 'Bola O.', phone: '+2348030000101' };

/**
 * Order requests for the farmer's next delivery (dates come from farmerWeek()). Buyers stay
 * anonymous to farmers: only their kind of kitchen and area are shown.
 */
export interface FarmerOrderRequest {
  id: string;
  /** "Restaurant" */
  buyerType: string;
  /** "Lekki" */
  area: string;
  /** Part of the buyer's weekly standing order */
  weekly?: boolean;
  /** Quantities at the farmer's own weekly price (product.priceKobo) */
  lines: { productId: string; quantity: number }[];
  /** Waiting for the farmer to answer (otherwise already accepted) */
  isNew?: boolean;
}

export const farmerOrderRequests: FarmerOrderRequest[] = [
  {
    id: 'REQ-2841',
    buyerType: 'Restaurant',
    area: 'Lekki',
    weekly: true,
    lines: [
      { productId: 'p_1', quantity: 20 },
      { productId: 'p_2', quantity: 8 },
    ],
    isNew: true,
  },
  {
    id: 'REQ-2840',
    buyerType: 'Caterer',
    area: 'Ikeja',
    lines: [{ productId: 'p_4', quantity: 4 }],
    isNew: true,
  },
  {
    id: 'REQ-2838',
    buyerType: 'Restaurant',
    area: 'Victoria Island',
    weekly: true,
    lines: [
      { productId: 'p_1', quantity: 16 },
      { productId: 'p_2', quantity: 6 },
    ],
  },
  {
    id: 'REQ-2836',
    buyerType: 'Hotel',
    area: 'Ikeja',
    lines: [
      { productId: 'p_1', quantity: 10 },
      { productId: 'p_4', quantity: 2 },
    ],
  },
];

export const farmerRequestById = (id: string) => farmerOrderRequests.find((r) => r.id === id);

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

/**
 * Paid and held payouts for earlier deliveries (the one for the next delivery is worked out from
 * the accepted requests). Each is paid within 24 hours of the kitchen confirming delivery.
 */
export interface FarmerPayout {
  id: string;
  /** Which past delivery: 1 = the most recent, 2 = the one before… (dates from farmerWeek()) */
  deliveriesAgo: number;
  /** "Roma tomatoes, tatashe" */
  produce: string;
  orderKobo: number;
  /** Optional farm-gate collection, in crates (its rate is set at onboarding) */
  farmGateCrates?: number;
  status: 'paid' | 'on_hold';
  /** Why it's held (open quality report) */
  holdReason?: string;
}

export const farmerPayoutHistory: FarmerPayout[] = [
  {
    id: 'PAY-2833',
    deliveriesAgo: 1,
    produce: 'Roma tomatoes, tatashe, rodo',
    orderKobo: 6_200_000,
    farmGateCrates: 4,
    status: 'paid',
  },
  {
    id: 'PAY-2832',
    deliveriesAgo: 1,
    produce: 'Tatashe 0.4 kg, quality check',
    orderKobo: 88_000,
    status: 'on_hold',
    holdReason: 'Kitchen reported soft peppers',
  },
  {
    id: 'PAY-2827',
    deliveriesAgo: 2,
    produce: 'Roma tomatoes',
    orderKobo: 4_000_000,
    status: 'paid',
  },
  {
    id: 'PAY-2821',
    deliveriesAgo: 3,
    produce: 'Roma tomatoes, tatashe',
    orderKobo: 6_120_000,
    status: 'paid',
  },
  {
    id: 'PAY-2815',
    deliveriesAgo: 4,
    produce: 'Rodo, tatashe',
    orderKobo: 3_500_000,
    status: 'paid',
  },
];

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
 * The admin Users page shows them only to signed-out design reviews (see lib/admin/useUsers).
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
export type PaymentStatus = 'paid' | 'awaiting' | 'refunded';

export type AdminOrder = OrderSummary & {
  customer: string;
  accountType: AccountType;
  /** The Wednesday or Saturday the order is delivered on (ISO date) */
  deliveryOn: string;
  zone: string;
  payment: PaymentStatus;
};

/** The first Wednesday or Saturday at least two days after the order was placed (the cut-off). */
const deliveryAfter = (placedAt: string) => {
  const d = new Date(placedAt);
  d.setUTCDate(d.getUTCDate() + 2);
  while (![3, 6].includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

const paymentFor = (status: OrderSummary['status']): PaymentStatus =>
  status === 'pending_payment' ? 'awaiting' : status === 'cancelled' ? 'refunded' : 'paid';

const asAdmin = (
  o: OrderSummary,
  customer: string,
  accountType: AccountType,
  zone: string,
): AdminOrder => ({
  ...o,
  customer,
  accountType,
  deliveryOn: deliveryAfter(o.placedAt),
  zone,
  payment: paymentFor(o.status),
});

export const adminOrders: AdminOrder[] = [
  ...buyerOrders.map((o) => asAdmin(o, 'Adaeze Okonkwo', 'household', 'Lekki to Victoria Island')),
  ...businessOrders.map((o) => asAdmin(o, 'Mama Caro Catering', 'business', 'Ikeja')),
].sort((a, b) => b.placedAt.localeCompare(a.placedAt));

export const adminOrderById = (id: string) => adminOrders.find((o) => o.id === id);

/** Onboarding: documents checked → field visit → Farmsity Verified. */
/**
 * Farmer verification, in order: applied (waiting for a visit date) → visit booked → visited
 * (checklist under review) → changes needed (fix and revisit) → approved (verified).
 */
export type ApplicantStage = 'applied' | 'visit_booked' | 'visited' | 'changes' | 'approved';

/** What the field officer checks on the farm visit. `consent` is optional; the rest are required. */
export const VISIT_CHECKS = [
  { id: 'soil', label: 'Soil and water source checked' },
  { id: 'rotation', label: 'Crop rotation and inputs recorded' },
  { id: 'harvest', label: 'Harvest handling and shade' },
  { id: 'storage', label: 'Storage at the farm store' },
  { id: 'capacity', label: 'Weekly capacity confirmed' },
  { id: 'charter', label: 'Quality charter explained and signed' },
  { id: 'consent', label: 'Consent for photos and stories', optional: true },
] as const;
export type VisitCheckId = (typeof VISIT_CHECKS)[number]['id'];
export type VisitChecklist = Partial<Record<VisitCheckId, boolean>>;

export interface FarmerApplicant {
  id: string;
  name: string;
  /** Second line under the name: farm name or size ("Adebayo Farm", "2 ha") */
  farmNote?: string;
  location: string;
  /** What they grow, as typed ("Ugu, efo tete") */
  produce?: string;
  specialty: string;
  phone: string; // E.164
  yearsFarming: number;
  acreage: string;
  appliedAt: string; // ISO date
  stage: ApplicantStage;
  /** Booked farm visit */
  visit?: FieldVisitValues;
  visitedAt?: string; // ISO date
  visitedBy?: string;
  checklist?: VisitChecklist;
  /** "60 bunches ugu" — shown in the capacity check */
  capacity?: string;
  photos?: number;
  /** What to fix before a revisit (stage "changes") */
  changes?: string;
  approvedAt?: string; // ISO date
}

const ALL_CHECKS: VisitChecklist = {
  soil: true,
  rotation: true,
  harvest: true,
  storage: true,
  capacity: true,
  charter: true,
};

export const farmerApplicants: FarmerApplicant[] = [
  {
    id: 'APP-044',
    name: 'Funmi Adebayo',
    farmNote: 'Adebayo Farm',
    location: 'Odeda, Ogun',
    produce: 'Tomatoes, tatashe, rodo',
    specialty: 'Tomatoes & Peppers',
    phone: '+2348061114455',
    yearsFarming: 11,
    acreage: '3 hectares',
    appliedAt: '2026-11-28',
    stage: 'visit_booked',
    visit: { date: '2026-12-17', window: 'Morning (8am – 12pm)' },
  },
  {
    id: 'APP-043',
    name: 'Tunde Bakare',
    farmNote: '2 ha',
    location: 'Ijebu-Ode, Ogun',
    produce: 'Ugu, efo tete',
    specialty: 'Leafy Greens',
    phone: '+2348062225566',
    yearsFarming: 7,
    acreage: '2 hectares',
    appliedAt: '2026-11-20',
    stage: 'visited',
    visit: { date: '2026-12-08', window: 'Morning (8am – 12pm)' },
    visitedAt: '2026-12-08',
    visitedBy: 'Bola O.',
    checklist: ALL_CHECKS,
    capacity: '60 bunches ugu',
    photos: 6,
  },
  {
    id: 'APP-042',
    name: 'Ngozi Adamma',
    farmNote: '3 plots',
    location: 'Eruwa, Oyo',
    produce: 'Shombo, rodo, onions',
    specialty: 'Peppers & Onions',
    phone: '+2348052223344',
    yearsFarming: 6,
    acreage: '3 plots',
    appliedAt: '2026-11-12',
    stage: 'changes',
    visit: { date: '2026-12-02', window: 'Afternoon (12pm – 4pm)' },
    visitedAt: '2026-12-02',
    visitedBy: 'Bola O.',
    checklist: { ...ALL_CHECKS, storage: false },
    capacity: '40 kg rodo',
    photos: 4,
    changes: 'Storage needs shade',
  },
  {
    id: 'APP-039',
    name: 'Biodun Fashola',
    farmNote: '8 acres',
    location: 'Ibadan, Oyo',
    produce: 'Yam, plantain',
    specialty: 'Tubers & Plantain',
    phone: '+2348031230003',
    yearsFarming: 14,
    acreage: '8 acres',
    appliedAt: '2026-10-30',
    stage: 'approved',
    visit: { date: '2026-11-10', window: 'Morning (8am – 12pm)' },
    visitedAt: '2026-11-10',
    visitedBy: 'Bola O.',
    checklist: { ...ALL_CHECKS, consent: true },
    capacity: '120 tubers yam',
    photos: 8,
    approvedAt: '2026-11-12',
  },
  {
    id: 'APP-045',
    name: 'Musa Danladi',
    farmNote: 'Family farm',
    location: 'Ikorodu, Lagos',
    produce: 'Red onions',
    specialty: 'Onions',
    phone: '+2348073334466',
    yearsFarming: 20,
    acreage: '5 acres',
    appliedAt: '2026-12-04',
    stage: 'applied',
  },
  {
    id: 'APP-046',
    name: 'Emeka Okafor',
    farmNote: '4 ha',
    location: 'Sango-Otta, Ogun',
    produce: 'Cassava, yam',
    specialty: 'Cassava & Yam',
    phone: '+2348031112233',
    yearsFarming: 12,
    acreage: '4 hectares',
    appliedAt: '2026-12-06',
    stage: 'applied',
  },
  {
    id: 'APP-041',
    name: 'Chiamaka Eze',
    farmNote: 'Eze Gardens',
    location: 'Ibadan, Oyo',
    produce: 'Plantain, ugu',
    specialty: 'Plantain',
    phone: '+2348054445577',
    yearsFarming: 5,
    acreage: '1.5 hectares',
    appliedAt: '2026-11-25',
    stage: 'visit_booked',
    visit: { date: '2026-12-19', window: 'Afternoon (12pm – 4pm)' },
  },
];

/**
 * TODO: GET /admin/deliveries?date= once routes are planned in the API.
 * Ops Deliveries (sample): one delivery day's plan. Trucks collect along each pickup route, the
 * harvest is sorted at the bay into van loads, and each van drops in one launch zone. The delivery
 * partner bills per van; the reconciliation checks that against the delivery fees buyers paid.
 */
export const deliveryPlan = {
  /** kg collected per route (farms on the route come from their towns) */
  pickups: [
    { routeId: 'abeokuta', kg: 690, crates: 46, truck: 'Truck A', leaves: '6am' },
    { routeId: 'ijebu', kg: 340, crates: 22, truck: 'Truck B', leaves: '7am' },
    { routeId: 'ibadan', kg: 320, crates: 21, truck: 'Truck C', leaves: '5am' },
  ],
  /** Van loads made up at the sorting bay */
  vans: [
    { id: 'Van 1', zone: 'Lekki to Victoria Island', kitchens: 6, homes: 8, kg: 330 },
    { id: 'Van 2', zone: 'Lekki to Victoria Island', kitchens: 3, homes: 6, kg: 310 },
    { id: 'Van 3', zone: 'Ikeja', kitchens: 7, homes: 2, kg: 380 },
    { id: 'Van 4', zone: 'Ikeja', kitchens: 4, homes: 4, kg: 330 },
  ],
  /** Last week: what the partner charged against what buyers paid for delivery (kobo) */
  reconciliation: [
    { day: 'Wednesday', deliveries: 31, vans: 4, feesKobo: 16_350_000, partnerKobo: 14_000_000 },
    { day: 'Saturday', deliveries: 36, vans: 4, feesKobo: 18_900_000, partnerKobo: 14_000_000 },
  ],
};

/** Today's orders by stage. "Issues" is the open quality flags count. */
/** Ops Payouts: this week's farmer payouts (Paystack Transfers once a delivery is confirmed). */
export interface PayoutRun {
  farmerId: string;
  deliveries: number;
  /** Produce value before the 5% commission */
  orderKobo: number;
  status: 'paid' | 'scheduled' | 'on_hold';
  /** Why it's held (open quality report) */
  holdReason?: string;
}

export const payoutRuns: PayoutRun[] = [
  { farmerId: 'f_1', deliveries: 3, orderKobo: 6_200_000, status: 'paid' },
  { farmerId: 'f_2', deliveries: 2, orderKobo: 3_840_000, status: 'paid' },
  {
    farmerId: 'f_3',
    deliveries: 2,
    orderKobo: 2_750_000,
    status: 'on_hold',
    holdReason: 'Kitchen reported unripe plantain',
  },
  { farmerId: 'f_4', deliveries: 3, orderKobo: 4_420_000, status: 'scheduled' },
  { farmerId: 'f_5', deliveries: 1, orderKobo: 1_960_000, status: 'scheduled' },
  { farmerId: 'f_6', deliveries: 2, orderKobo: 2_180_000, status: 'paid' },
];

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
