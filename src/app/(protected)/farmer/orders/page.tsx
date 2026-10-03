import { Package } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="My Orders"
      phase="Phase 4"
      icon={Package}
      description="Incoming orders with accept/decline, order history. Mirrors WhatsApp notifications."
    />
  );
}
