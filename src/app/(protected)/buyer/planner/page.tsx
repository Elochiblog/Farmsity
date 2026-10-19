import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import AppPageHeader from '@/components/AppPageHeader';
import AppPill from '@/components/AppPill';
import MealPlanner from './components/MealPlanner';

export const metadata: Metadata = { title: 'AI Meal Planner' };

export default function PlannerPage() {
  return (
    <div className="space-y-6">
      <AppPageHeader
        overline={
          <AppPill tone="gold" caps icon={<Sparkles />}>
            AI Meal Planner
          </AppPill>
        }
        title="Plan your week"
        badge={
          <p className="b1-r text-ts">
            Tell us what you want to cook and we&apos;ll build your farm-direct shopping list.
          </p>
        }
      />
      <MealPlanner />
    </div>
  );
}
