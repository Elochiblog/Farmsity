import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { IconTile } from "./icon-tile";
import { cn } from "@/lib/utils";

/** Big tappable option card — "Order Fresh Produce" / "Join as a Farmer", account-type selector. */
export function ChoiceCard({
  href,
  icon,
  title,
  description,
  selected,
  className,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  selected?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-4 rounded-card border-2 bg-white p-4 transition-colors hover:border-primary-200 hover:bg-primary-50 focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none sm:p-5",
        selected ? "border-primary" : "border-neutral-200",
        className,
      )}
    >
      <IconTile icon={icon} />
      <div className="min-w-0 flex-1">
        <h3 className="b1-b">{title}</h3>
        <p className="text-text-secondary b2-r">{description}</p>
      </div>
      <ArrowRight
        className="size-4 shrink-0 text-text-secondary transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}
