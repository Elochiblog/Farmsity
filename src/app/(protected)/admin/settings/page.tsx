import { Settings } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Settings"
      phase="Phase 7"
      icon={Settings}
      description="Delivery zones, windows, fees and platform settings."
    />
  );
}
