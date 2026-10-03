import { Package } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Order Management"
      phase="Phase 4"
      icon={Package}
      description="Filterable table of all orders by status, manual dispatch and reassignment."
    />
  );
}
