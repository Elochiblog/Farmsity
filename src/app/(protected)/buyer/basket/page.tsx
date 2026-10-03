import { ShoppingBasket } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="Your Basket"
      phase="Phase 3"
      icon={ShoppingBasket}
      description="Inline quantity editing, subtotal, delivery fee by Lagos zone, delivery window selector, address confirmation."
    />
  );
}
