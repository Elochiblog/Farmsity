import type { Metadata } from 'next';
import { getSession, isBusiness } from '@/lib/auth/session';
import BasketView from './components/BasketView';
import WeekOrderView from './components/WeekOrderView';

export const metadata: Metadata = { title: 'Your basket' };

/** Homes: the basket. Kitchens: this week's order (same basket store, more controls). */
export default async function BasketPage() {
  const user = await getSession();
  return isBusiness(user) ? (
    <WeekOrderView userId={user.id} location={user.location ?? ''} />
  ) : (
    <BasketView />
  );
}
