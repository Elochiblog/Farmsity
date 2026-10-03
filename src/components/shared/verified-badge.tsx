import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Core trust signal — must appear near every produce item (brand brief). */
export function VerifiedBadge({
  className,
  overlay = false,
}: {
  className?: string;
  overlay?: boolean;
}) {
  return (
    <Badge
      variant="verified"
      caps
      className={cn(overlay && "border-white/60 bg-white/90 backdrop-blur", className)}
    >
      <ShieldCheck aria-hidden />
      {siteConfig.verifiedLabel}
    </Badge>
  );
}
