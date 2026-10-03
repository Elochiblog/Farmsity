/**
 * Seed data taken from the Figma screens. Used until the API exists.
 * Images come from /public/images — replace with real Farmsity farmer/produce photos
 * (the brand brief forbids stock imagery).
 */
import type { Farmer, Product } from '@/types/catalogue.types';
import type { OrderSummary } from '@/types/order.types';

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
  },
  {
    id: 'f_4',
    slug: 'chinyere-nwosu',
    name: 'Chinyere Nwosu',
    location: 'Osogbo, Osun State',
    yearsFarming: 12,
    rating: 4.9,
    ordersCount: 287,
    specialties: ['Peppers', 'Onions'],
    verified: true,
  },
];

export const products: Product[] = [
  {
    id: 'p_1',
    name: 'Roma Tomatoes',
    category: 'Vegetables',
    unit: 'kg',
    priceKobo: 180_000,
    stock: 'in_stock',
    farmerId: 'f_1',
  },
  {
    id: 'p_2',
    name: 'Fresh Tatashe',
    category: 'Peppers',
    unit: 'kg',
    priceKobo: 220_000,
    stock: 'in_stock',
    farmerId: 'f_4',
  },
  {
    id: 'p_3',
    name: 'Efo Tete',
    localName: 'Spinach',
    category: 'Leafy greens',
    unit: 'bunch',
    priceKobo: 80_000,
    stock: 'in_stock',
    farmerId: 'f_2',
  },
  {
    id: 'p_4',
    name: 'Rodo',
    localName: 'Scotch Bonnet',
    category: 'Peppers',
    unit: 'kg',
    priceKobo: 350_000,
    stock: 'low_stock',
    farmerId: 'f_4',
  },
];

export const buyerOrders: OrderSummary[] = [
  {
    id: 'FMS-00842',
    itemsCount: 4,
    totalKobo: 1_840_000,
    status: 'in_transit',
    placedAt: '2026-07-10',
  },
  {
    id: 'FMS-00831',
    itemsCount: 3,
    totalKobo: 2_420_000,
    status: 'delivered',
    placedAt: '2026-07-03',
  },
  {
    id: 'FMS-00819',
    itemsCount: 3,
    totalKobo: 1_160_000,
    status: 'delivered',
    placedAt: '2026-06-26',
  },
  {
    id: 'FMS-00807',
    itemsCount: 3,
    totalKobo: 1_980_000,
    status: 'delivered',
    placedAt: '2026-06-19',
  },
];

export const farmerById = (id: string) => farmers.find((f) => f.id === id);
