export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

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
  unit: 'kg' | 'bunch' | 'basket' | 'piece' | 'crate';
  priceKobo: number; // money is always stored as integer kobo
  stock: StockStatus;
  farmerId: string;
  imageUrl?: string;
}
