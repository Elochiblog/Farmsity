import { cn } from "@/lib/utils";

/** Top of every dashboard page: small overline, big title, actions on the right (stack on mobile). */
export function PageHeader({
  overline,
  title,
  badge,
  actions,
  className,
}: {
  overline?: React.ReactNode;
  title: React.ReactNode;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn("flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between", className)}
    >
      <div className="min-w-0 space-y-1">
        {overline && <p className="text-text-secondary b2-r">{overline}</p>}
        <h1 className="h3-b break-words">{title}</h1>
        {badge}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 sm:justify-end">{actions}</div>}
    </header>
  );
}
