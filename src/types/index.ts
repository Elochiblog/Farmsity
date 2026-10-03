/* Shared domain types. Feature-specific types live in features/<domain>/types.ts */

export type Role = "buyer" | "farmer" | "admin";
/** Buyer sub-type: one buyer app, vendor tools are layered on for "vendor". */
export type AccountType = "household" | "vendor";

export interface SessionUser {
  id: string;
  name: string;
  phone: string;
  role: Role;
  accountType?: AccountType; // only for role === "buyer"
  businessName?: string; // vendor accounts
  location?: string;
  avatarUrl?: string;
}

export type OrderStatus =
  | "pending_payment"
  | "confirmed"
  | "farmer_accepted"
  | "picked_up"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "flagged"
  | "cancelled";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Farmer {
  id: string;
  slug: string;
  name: string;
  location: string; // "Abeokuta, Ogun State"
  yearsFarming: number;
  rating: number;
  ordersCount: number;
  specialties: string[];
  verified: boolean;
  avatarUrl?: string;
  bio?: string;
}

export interface Product {
  id: string;
  name: string;
  localName?: string;
  category: string;
  unit: "kg" | "bunch" | "basket" | "piece" | "crate";
  priceKobo: number; // money is always stored as integer kobo
  stock: StockStatus;
  farmerId: string;
  imageUrl?: string;
}

export interface OrderSummary {
  id: string; // "FMS-00842"
  itemsCount: number;
  totalKobo: number;
  status: OrderStatus;
  placedAt: string; // ISO date
  thumbnailUrl?: string;
}
