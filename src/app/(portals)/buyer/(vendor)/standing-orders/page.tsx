import { RefreshCw } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Standing Orders"
      phase="Phase 5"
      icon={RefreshCw}
      description="Saved templates (e.g. Weekly Thursday Basket), create-new flow, one-click reorder."
    />
  );
}
