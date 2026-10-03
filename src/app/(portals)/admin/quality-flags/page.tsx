import { Flag } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Quality Flags"
      phase="Phase 4"
      icon={Flag}
      description="Open flags with photo evidence; resolve with Full Refund / Partial Refund / Replacement / Dismiss."
    />
  );
}
