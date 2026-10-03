import { TrendingUp } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Earnings"
      phase="Phase 4"
      icon={TrendingUp}
      description="Earnings per order, total to date, pending payouts, payout history."
    />
  );
}
