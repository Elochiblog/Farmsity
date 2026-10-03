import { Wallet } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Payouts"
      phase="Phase 4"
      icon={Wallet}
      description="Farmer payout runs via Paystack Transfers, released after delivery confirmation."
    />
  );
}
