import { User } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Users"
      phase="Phase 4"
      icon={User}
      description="Buyers (household/business), farmers and admin roles."
    />
  );
}
