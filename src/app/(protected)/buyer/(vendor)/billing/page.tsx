import { Receipt } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Billing & Subscription"
      phase="Phase 5"
      icon={Receipt}
      description="Current plan, renewal date, upgrade/downgrade, invoice history with PDF downloads."
    />
  );
}
