import { cn } from "@/lib/utils";

/** Section title row: eyebrow ("FRESH TODAY") or title + optional action ("See all"). */
export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "start",
  className,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-3",
        align === "center" && "flex-col items-center text-center",
        className,
      )}
    >
      <div className={cn("space-y-1.5", align === "center" && "max-w-2xl")}>
        {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
        {title && <h2 className="h4-b">{title}</h2>}
        {description && <p className="text-text-secondary b1-r">{description}</p>}
      </div>
      {action}
    </div>
  );
}
