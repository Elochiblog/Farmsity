import { RefreshCw } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Standing Orders"
      phase="Phase 5"
      icon={RefreshCw}
      description="Saved templates (e.g. Weekly Thursday Basket), create-new flow, one-click reorder."
    />
  );
}
