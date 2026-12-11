import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession, isBusiness } from '@/lib/auth/session';
import AppPageHeader from '@/components/AppPageHeader';
import ChooseStarterBasket from './components/ChooseStarterBasket';

export const metadata: Metadata = { title: 'Choose a starter basket' };

/** Households only: swap the basket for a ready-made one, then check out. */
export default async function StarterBasketPage() {
  const user = await getSession();
  if (isBusiness(user)) redirect('/buyer/basket');
  return (
    <div className="mx-auto max-w-2xl space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Choose a starter basket"
        subtitle="Sized for a home of three to four. Change anything before you pay."
        backHref="/buyer"
      />
      <ChooseStarterBasket userId={user.id} />
    </div>
  );
}
