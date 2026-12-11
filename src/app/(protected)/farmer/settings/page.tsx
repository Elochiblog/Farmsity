import type { Metadata } from 'next';
import NotificationSettings from '@/app/(protected)/components/NotificationSettings';
import PasswordSection from '@/app/(protected)/components/PasswordSection';
import { getSession } from '@/lib/auth/session';
import { farmerById } from '@/lib/data/mock.data';
import FarmerPageHeader from '../components/FarmerPageHeader';
import FarmerHelpCard from './components/FarmerHelpCard';
import FarmProfileCard from './components/FarmProfileCard';
import PayoutAccountCard from './components/PayoutAccountCard';
import VerificationCard from './components/VerificationCard';

export const metadata: Metadata = { title: 'Settings' };

/** Farmer Settings — same layout as the buyer profile: details left, settings right. */
export default async function FarmerSettingsPage() {
  const user = await getSession();
  const farmer = farmerById('f_1')!; // the demo farmer behind the signed-in farmer account

  return (
    <div className="space-y-6">
      <FarmerPageHeader
        title="Settings"
        subtitle="Your details, farm, payout account and notifications."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-6">
          <FarmProfileCard userId={user.id} farmer={farmer} phone={user.phone}>
            <PasswordSection userId={user.id} phone={user.phone} account={{ path: 'farmer' }} />
          </FarmProfileCard>
          <PayoutAccountCard userId={user.id} />
        </div>

        <aside className="min-w-0 space-y-6" aria-label="Settings">
          <NotificationSettings userId={user.id} kind="farmer" />
          <VerificationCard
            userId={user.id}
            fallback={farmer.verified}
            publicHref={`/farmers/${farmer.slug}`}
          />
          <FarmerHelpCard />
        </aside>
      </div>
    </div>
  );
}
