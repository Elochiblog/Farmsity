import { Package } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Order Management"
      phase="Phase 4"
      icon={Package}
      description="Filterable table of all orders by status, manual dispatch and reassignment."
    />
  );
}
