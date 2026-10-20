import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import { getSession } from '@/lib/auth/session';
import { BULK_MIN_KOBO } from '@/lib/business/plans';
import { formatNaira } from '@/lib/utils';
import BulkOrderBuilder from './components/BulkOrderBuilder';

export const metadata: Metadata = { title: 'Bulk Order' };

export default async function BulkOrderPage() {
  const user = await getSession();
  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Bulk Order"
        badge={
          <p className="b2-r text-ts">
            Minimum order {formatNaira(BULK_MIN_KOBO)}. Bulk pricing applied at checkout. All
            produce farm-verified.
          </p>
        }
      />
      <BulkOrderBuilder userId={user.id} fallbackPlan={user.plan ?? 'starter'} />
    </div>
  );
}
