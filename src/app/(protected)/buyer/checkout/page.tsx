import type { Metadata } from 'next';
import { getSession, isBusiness } from '@/lib/auth/session';
import { BUSINESS_ADDRESS } from '@/lib/data/mock.data';
import AppPageHeader from '@/components/AppPageHeader';
import CheckoutForm from './components/CheckoutForm';

export const metadata: Metadata = { title: 'Checkout' };

export default async function CheckoutPage() {
  const user = await getSession();
  const business = isBusiness(user);
  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title={business ? 'Review and pay' : 'Checkout'}
        subtitle={
          business
            ? 'Check the delivery and payment, then pay before the cut-off.'
            : 'Check your delivery, then pay. Your money is held until delivery.'
        }
        backHref="/buyer/basket"
      />
      {/* TODO(Phase 2): the kitchen's address from the account API */}
      <CheckoutForm
        business={business}
        userId={user.id}
        defaultAddress={business ? BUSINESS_ADDRESS : undefined}
      />
    </div>
  );
}
