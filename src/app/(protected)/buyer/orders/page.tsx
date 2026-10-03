import { Package } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Orders"
      phase="Phase 3"
      icon={Package}
      description="Full order history with filters; vendors also see invoices."
    />
  );
}
