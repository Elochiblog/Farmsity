import { Users } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Farmer Onboarding"
      phase="Phase 4"
      icon={Users}
      description="Verification checklist (Farm Visit / Identity / Quality / Agreement / WhatsApp) and farmer creation form."
    />
  );
}
