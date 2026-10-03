import { CreditCard } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Checkout"
      phase="Phase 3"
      icon={CreditCard}
      description="Paystack (card + bank transfer), order summary sidebar, minimum order messaging."
    />
  );
}
