import { ToggleLeft } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Produce Availability"
      phase="Phase 2"
      icon={ToggleLeft}
      description="Toggle each produce item available/unavailable, set price per unit."
    />
  );
}
