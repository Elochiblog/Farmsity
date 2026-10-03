import { User } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Farm Profile"
      phase="Phase 4"
      icon={User}
      description="Farm name, location (state/LGA), produce categories, bank details for payouts."
    />
  );
}
