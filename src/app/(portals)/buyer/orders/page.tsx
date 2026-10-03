import { Package } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Orders"
      phase="Phase 3"
      icon={Package}
      description="Full order history with filters; vendors also see invoices."
    />
  );
}
