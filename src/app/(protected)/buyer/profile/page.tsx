import { User } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Profile"
      phase="Phase 3"
      icon={User}
      description="Saved addresses, payment methods, recurring orders, farmer ratings given. Vendors: business profile & multiple delivery addresses."
    />
  );
}
