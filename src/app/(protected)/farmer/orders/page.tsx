import type { Metadata } from 'next';
import FarmerOrdersView, { type OrdersTab } from './components/FarmerOrdersView';

export const metadata: Metadata = { title: 'My Orders' };

const TABS: OrdersTab[] = ['new', 'harvest', 'completed'];

export default async function FarmerOrdersPage({ searchParams }: PageProps<'/farmer/orders'>) {
  const { tab } = await searchParams;
  return <FarmerOrdersView tab={TABS.includes(tab as OrdersTab) ? (tab as OrdersTab) : 'new'} />;
}
