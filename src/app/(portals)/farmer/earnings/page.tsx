import { TrendingUp } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Earnings"
      phase="Phase 4"
      icon={TrendingUp}
      description="Earnings per order, total to date, pending payouts, payout history."
    />
  );
}
