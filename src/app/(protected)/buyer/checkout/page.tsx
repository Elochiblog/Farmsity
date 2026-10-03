import { CreditCard } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Checkout"
      phase="Phase 3"
      icon={CreditCard}
      description="Paystack (card + bank transfer), order summary sidebar, minimum order messaging."
    />
  );
}
