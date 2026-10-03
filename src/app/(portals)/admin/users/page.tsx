import { User } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Users"
      phase="Phase 4"
      icon={User}
      description="Buyers (household/vendor), farmers and admin roles."
    />
  );
}
