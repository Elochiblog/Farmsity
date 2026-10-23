import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import OrderManager, { type OrderTypeFilter } from './components/OrderManager';
import { firstParam } from '@/lib/utils';

export const metadata: Metadata = { title: 'Order management' };

const TYPES: OrderTypeFilter[] = ['all', 'household', 'business'];

export default async function OrderManagementPage({ searchParams }: PageProps<'/admin/orders'>) {
  const sp = await searchParams;
  const type = firstParam(sp.type) as OrderTypeFilter;

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Order Management"
        badge={<p className="b2-r text-ts">All household and business orders in one view.</p>}
      />
      <OrderManager initial={{ q: firstParam(sp.q), type: TYPES.includes(type) ? type : 'all' }} />
    </div>
  );
}
