import { Sparkles } from 'lucide-react';
import AppPlaceholder from '@/components/AppPlaceholder';

export default function Page() {
  return (
    <AppPlaceholder
      title="AI Meal Planner"
      phase="Phase 6"
      icon={Sparkles}
      description="Recipe or budget input → editable shopping list from the live catalogue → Add all to basket, with substitution notes."
    />
  );
}
