import { Receipt } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Billing & Subscription"
      phase="Phase 5"
      icon={Receipt}
      description="Current plan, renewal date, upgrade/downgrade, invoice history with PDF downloads."
    />
  );
}
