import { User } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Farm Profile"
      phase="Phase 4"
      icon={User}
      description="Farm name, location (state/LGA), produce categories, bank details for payouts."
    />
  );
}
