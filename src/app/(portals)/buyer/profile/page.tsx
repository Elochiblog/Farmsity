import { User } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Profile"
      phase="Phase 3"
      icon={User}
      description="Saved addresses, payment methods, recurring orders, farmer ratings given. Vendors: business profile & multiple delivery addresses."
    />
  );
}
