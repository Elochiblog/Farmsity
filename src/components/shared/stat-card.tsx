import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: React.ReactNode;
  icon?: LucideIcon;
  /** "highlight" = solid green card (first KPI in every dashboard) */
  tone?: "default" | "highlight";
  hint?: React.ReactNode;
  className?: string;
}

/** KPI tile used on all four dashboards. */
export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "default",
  hint,
  className,
}: StatCardProps) {
  const hl = tone === "highlight";
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-card border p-4 sm:p-5",
        hl ? "border-primary bg-primary text-white" : "bg-card shadow-card",
        className,
      )}
    >
      {Icon && <Icon aria-hidden className={cn("size-5", hl ? "text-white/80" : "text-primary")} />}
      <p className={cn("b2-m", hl ? "text-white/80" : "text-text-secondary")}>{label}</p>
      <p className="truncate num h3-b">{value}</p>
      {hint && <p className={cn("f1-m", hl ? "text-white/70" : "text-text-muted")}>{hint}</p>}
    </div>
  );
}
