import type { StaticImageData } from 'next/image';

export type OrderStatus =
  | 'pending_payment'
  | 'confirmed'
  | 'farmer_accepted'
  | 'picked_up'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'flagged'
  | 'cancelled';

export interface OrderSummary {
  id: string; // "FMS-00842"
  itemsCount: number;
  totalKobo: number;
  status: OrderStatus;
  placedAt: string; // ISO date
  /** Photo of the main item — static import from src/assets or a remote URL. */
  thumbnail?: StaticImageData | string;
}

export interface OrderLine {
  productId: string;
  quantity: number;
}

export interface Rider {
  name: string;
  phone: string; // E.164, e.g. "+2348031234567"
  rating: number;
  deliveries: number;
}

/** Full order for the tracking + confirm-delivery screens. */
export interface OrderDetail extends OrderSummary {
  lines: OrderLine[];
  address: string;
  deliveryWindow: string;
  deliveryKobo: number;
  rider?: Rider;
  /** ISO time the rider handed it over (delivered orders) */
  deliveredAt?: string;
}

/** Buyer's verdict on one delivered item. */
export const ISSUE_TYPES = [
  'Not fresh',
  'Wrong weight',
  'Damaged',
  'Missing item',
  'Other',
] as const;
export type IssueType = (typeof ISSUE_TYPES)[number];
