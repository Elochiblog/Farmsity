import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppOrderList from '@/components/AppOrderList';
import AppOrderRow from '@/components/AppOrderRow';
import AppPageHeader from '@/components/AppPageHeader';
import { getSession, isVendor } from '@/lib/auth/session';
import { buyerOrders, buyerStats } from '@/lib/data/mock.data';
import { formatNaira } from '@/lib/utils';
import AccountSettings from './components/AccountSettings';
import ProfileDetailsCard from './components/ProfileDetailsCard';
import SavedAddressesCard from './components/SavedAddressesCard';

export const metadata: Metadata = { title: 'My Profile' };

export default async function ProfilePage() {
  const user = await getSession();
  const vendor = isVendor(user);
  const stats = buyerStats();
  const memberSince = user.memberSince
    ? new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }).format(
        new Date(user.memberSince),
      )
    : '—';

  return (
    <div className="space-y-6">
      <AppPageHeader title="My Profile" />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-6">
          <ProfileDetailsCard
            userId={user.id}
            name={user.name}
            email={user.email}
            phone={user.phone}
            accountLabel={
              vendor ? `${user.businessName ?? 'Business'} · Business` : 'Household member'
            }
          />
          <SavedAddressesCard />
          <AppCard as="section" padding="none" className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 sm:px-6">
              <h2 className="b1-b text-text">Order History</h2>
              <AppButton variant="outline" size="sm" href="/buyer/orders" endIcon={<ArrowRight />}>
                View all
              </AppButton>
            </div>
            <AppOrderList className="rounded-none border-x-0 border-b-0 shadow-none">
              {buyerOrders.slice(0, 3).map((o) => (
                <AppOrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
              ))}
            </AppOrderList>
          </AppCard>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-22" aria-label="Account">
          <AccountSettings />
          <section className="rounded-card border border-cream-stroke bg-cream p-5 sm:p-6">
            <h2 className="b1-b text-text">Account Stats</h2>
            <dl className="mt-4 space-y-3">
              {[
                ['Total Spent', formatNaira(stats.totalSpentKobo)],
                ['Orders Placed', stats.ordersPlaced],
                ['Farmers Supported', stats.farmersSupported],
                ['Member Since', memberSince],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="b2-r text-ts">{label}</dt>
                  <dd className="num b2-b text-text">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}
