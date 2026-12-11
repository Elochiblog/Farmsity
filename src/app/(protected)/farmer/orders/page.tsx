import type { Metadata } from 'next';
import { farmerWeek } from '@/lib/delivery/schedule';
import FarmerOrdersView, { type OrdersTab } from './components/FarmerOrdersView';

export const metadata: Metadata = { title: 'Orders' };

const TABS: OrdersTab[] = ['new', 'accepted', 'completed'];

export default async function FarmerOrdersPage({ searchParams }: PageProps<'/farmer/orders'>) {
  const { tab } = await searchParams;
  return (
    <FarmerOrdersView
      tab={TABS.includes(tab as OrdersTab) ? (tab as OrdersTab) : 'new'}
      week={farmerWeek()}
    />
  );
}
