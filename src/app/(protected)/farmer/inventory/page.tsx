import type { Metadata } from 'next';
import { products } from '@/lib/data/mock.data';
import InventoryManager from './components/InventoryManager';

export const metadata: Metadata = { title: 'Inventory' };

const FARMER_ID = 'f_1'; // the demo farmer behind the signed-in farmer account

export default function FarmerInventoryPage() {
  return <InventoryManager products={products.filter((p) => p.farmerId === FARMER_ID)} />;
}
