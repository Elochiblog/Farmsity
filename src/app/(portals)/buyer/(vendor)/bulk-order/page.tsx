import { ShoppingCart } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Bulk Order"
      phase="Phase 5"
      icon={ShoppingCart}
      description="Dense table: item, quantity (no minimum), price, delivery window — vendor accounts only."
    />
  );
}
