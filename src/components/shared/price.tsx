import { formatNaira } from "@/lib/format";
import { cn } from "@/lib/utils";

/** ₦ price with optional unit — always tabular figures. */
export function Price({
  kobo,
  unit,
  className,
}: {
  kobo: number;
  unit?: string;
  className?: string;
}) {
  return (
    <span className={cn("num text-primary b1-b", className)}>
      {formatNaira(kobo)}
      {unit && <span className="text-text-muted f1-m"> / {unit}</span>}
    </span>
  );
}
