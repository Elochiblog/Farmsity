import { Wallet } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Payouts"
      phase="Phase 4"
      icon={Wallet}
      description="Farmer payout runs via Paystack Transfers, released after delivery confirmation."
    />
  );
}
