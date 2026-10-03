import type { LucideIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { IconTile } from "./icon-tile";
import { cn } from "@/lib/utils";

const banner = cva(
  "flex flex-col gap-4 rounded-card border p-4 sm:flex-row sm:items-center sm:p-6",
  {
    variants: {
      tone: {
        tint: "border-primary-200 bg-primary-50", // "Order on the way", standing order active
        dark: "border-soil bg-soil text-white", // AI Planner promo
        alert: "border-error/30 bg-error-light/40", // Active quality flags
        warm: "border-cream-dark bg-cream-light",
      },
    },
    defaultVariants: { tone: "tint" },
  },
);

/** Full-width highlight strip with icon, text and a CTA. */
export function CalloutBanner({
  icon,
  eyebrow,
  title,
  description,
  action,
  tone,
  className,
}: {
  icon?: LucideIcon;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
} & VariantProps<typeof banner>) {
  return (
    <section className={cn(banner({ tone }), className)}>
      {icon && <IconTile icon={icon} tone={tone === "dark" ? "inverse" : "solid"} />}
      <div className="min-w-0 flex-1 space-y-1">
        {eyebrow}
        <h2 className={cn(tone === "dark" ? "h5-b" : "b1-b")}>{title}</h2>
        {description && (
          <p className={cn("b2-r", tone === "dark" ? "text-white/70" : "text-text-secondary")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </section>
  );
}
