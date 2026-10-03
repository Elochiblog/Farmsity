import { Sparkles } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export default function Page() {
  return (
    <PlaceholderPage
      title="AI Meal Planner"
      phase="Phase 6"
      icon={Sparkles}
      description="Recipe or budget input → editable shopping list from the live catalogue → Add all to basket, with substitution notes."
    />
  );
}
