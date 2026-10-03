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
  thumbnailUrl?: string;
}
