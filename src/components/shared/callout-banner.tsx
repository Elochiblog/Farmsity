import type { LucideIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { IconTile } from "./icon-tile";
import { cn } from "@/lib/utils";

const banner = cva(
  "flex flex-col gap-4 rounded-card border p-4 sm:flex-row sm:items-center sm:p-6",
  {
    variants: {
      tone: {
        tint: "border-primary/20 bg-surface bg-linear-to-r from-primary-light to-primary-light", // tint over white. "Order on the way", standing order active
        dark: "border-soil bg-soil text-white", // AI Planner promo
        alert: "border-error/30 bg-error-light/40", // Active quality flags
        warm: "border-cream-stroke bg-cream/60",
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
          <p className={cn("b2-r", tone === "dark" ? "text-white/70" : "text-ts")}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </section>
  );
}
