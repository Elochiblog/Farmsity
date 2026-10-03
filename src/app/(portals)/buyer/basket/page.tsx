import { ShoppingBasket } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Your Basket"
      phase="Phase 3"
      icon={ShoppingBasket}
      description="Inline quantity editing, subtotal, delivery fee by Lagos zone, delivery window selector, address confirmation."
    />
  );
}
