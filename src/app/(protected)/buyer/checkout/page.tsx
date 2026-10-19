import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import CheckoutForm from './components/CheckoutForm';

export const metadata: Metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return (
    <div className="space-y-6">
      <AppPageHeader title="Checkout" />
      <CheckoutForm />
    </div>
  );
}
