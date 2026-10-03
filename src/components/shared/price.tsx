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
    <span className={cn("num b1-b text-primary", className)}>
      {formatNaira(kobo)}
      {unit && <span className="f1-m text-ts"> / {unit}</span>}
    </span>
  );
}
