import { Package } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="My Orders"
      phase="Phase 4"
      icon={Package}
      description="Incoming orders with accept/decline, order history. Mirrors WhatsApp notifications."
    />
  );
}
