import { ShoppingCart } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Bulk Order"
      phase="Phase 5"
      icon={ShoppingCart}
      description="Dense table: item, quantity (no minimum), price, delivery window — vendor accounts only."
    />
  );
}
