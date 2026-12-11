import type { Metadata } from 'next';
import { getSession } from '@/lib/auth/session';
import { farmerWeek } from '@/lib/delivery/schedule';
import PayoutsView from './components/PayoutsView';

export const metadata: Metadata = { title: 'Payouts' };

export default async function FarmerPayoutsPage() {
  const user = await getSession();
  return <PayoutsView userId={user.id} week={farmerWeek()} />;
}
