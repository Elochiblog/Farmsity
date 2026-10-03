import type { LucideIcon } from "lucide-react";
import { EmptyState, PageHeader } from "@/components/shared";

/** Temporary page body for routes that are scaffolded but not built yet. */
export function PlaceholderPage({
  title,
  overline,
  phase,
  description,
  icon,
}: {
  title: string;
  overline?: string;
  phase: string;
  description: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="space-y-6">
      <PageHeader overline={overline} title={title} />
      <EmptyState icon={icon} title={`Scaffolded — built in ${phase}`} description={description} />
    </div>
  );
}
