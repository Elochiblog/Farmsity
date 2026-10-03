import type { LucideIcon } from 'lucide-react';
import AppEmptyState from '@/components/AppEmptyState';
import AppPageHeader from '@/components/AppPageHeader';

export interface AppPlaceholderProps {
  title: string;
  overline?: string;
  phase: string;
  description: string;
  icon?: LucideIcon;
}

/** Temporary page body for routes that are scaffolded but not built yet. */
export default function AppPlaceholder({
  title,
  overline,
  phase,
  description,
  icon,
}: AppPlaceholderProps) {
  return (
    <div className="space-y-6">
      <AppPageHeader overline={overline} title={title} />
      <AppEmptyState
        icon={icon}
        title={`Scaffolded — built in ${phase}`}
        description={description}
      />
    </div>
  );
}
