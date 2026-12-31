import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import PricingBoard from './components/PricingBoard';

export const metadata: Metadata = { title: 'Fees & pricing' };

/**
 * What buyers and farmers pay, editable by Ops with a change log (farmsity-api /admin/pricing).
 * Buyer rates change at once; farmer rates after 30 days' notice. Farm prices are set weekly in the
 * catalogue.
 */
export default function PricingPage() {
  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Fees & pricing"
        subtitle="What buyers pay on top of produce, and what farmers pay. Every change is logged."
      />
      <PricingBoard />
    </div>
  );
}
