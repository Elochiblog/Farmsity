import type { LucideIcon } from "lucide-react";
import { Sprout } from "lucide-react";
import { IconTile } from "./icon-tile";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon = Sprout,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-card border border-dashed bg-surface px-6 py-12 text-center",
        className,
      )}
    >
      <IconTile icon={icon} size="lg" />
      <h2 className="h6-b">{title}</h2>
      {description && <p className="b2-r max-w-md text-ts">{description}</p>}
      {action}
    </div>
  );
}
