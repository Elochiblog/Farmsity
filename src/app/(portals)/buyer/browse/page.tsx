import { Search } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="Browse Produce"
      phase="Phase 2"
      icon={Search}
      description="Filterable grid (category, availability, price), search, produce cards with farmer trust signals."
    />
  );
}
