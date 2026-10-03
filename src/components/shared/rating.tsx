import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  showStars = false,
  className,
}: {
  value: number;
  count?: number;
  showStars?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 b2-s", className)}
      aria-label={`Rated ${value} out of 5`}
    >
      {showStars ? (
        Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            aria-hidden
            className={cn(
              "size-3.5",
              i < Math.round(value) ? "fill-gold text-gold" : "text-neutral-300",
            )}
          />
        ))
      ) : (
        <Star aria-hidden className="size-3.5 fill-gold text-gold" />
      )}
      <span className="num">{value.toFixed(1)}</span>
      {count !== undefined && <span className="num font-normal text-text-muted">({count})</span>}
    </span>
  );
}
