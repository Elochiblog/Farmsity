import { Settings } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Settings"
      phase="Phase 7"
      icon={Settings}
      description="Delivery zones, windows, fees and platform settings."
    />
  );
}
