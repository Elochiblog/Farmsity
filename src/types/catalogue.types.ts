import type { StaticImageData } from 'next/image';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Farmer {
  id: string;
  slug: string;
  name: string;
  location: string; // "Abeokuta, Ogun State"
  /** E.164 — Ops contact (WhatsApp); never shown to buyers */
  phone?: string;
  yearsFarming: number;
  rating: number;
  ordersCount: number;
  specialties: string[];
  verified: boolean;
  /** Portrait — static import from src/assets (preferred) or a remote URL. */
  avatar?: StaticImageData | string;
  bio?: string;
  /** Named crops shown as tags on the farmers page, e.g. "Roma Tomatoes" */
  produce?: string[];
}

export interface Product {
  id: string;
  name: string;
  localName?: string;
  category: string;
  unit: 'kg' | 'bunch' | 'hand' | 'basket' | 'piece' | 'crate';
  priceKobo: number; // money is always stored as integer kobo
  stock: StockStatus;
  farmerId: string;
  /** Static import from src/assets (preferred) or a remote URL once the API serves photos. */
  image?: StaticImageData | string;
  /** Extra photos for the detail-page gallery (main `image` is shown first) */
  gallery?: (StaticImageData | string)[];
  description?: string;
}
