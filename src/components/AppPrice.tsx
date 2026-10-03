import { cn, formatNaira } from '@/lib/utils';

/** ₦ price with optional unit — always tabular figures. Pass money as integer kobo. */
export default function AppPrice({
  kobo,
  unit,
  className,
}: {
  kobo: number;
  unit?: string;
  className?: string;
}) {
  return (
    <span className={cn('num b1-b text-primary', className)}>
      {formatNaira(kobo)}
      {unit && <span className="f1-m text-ts"> / {unit}</span>}
    </span>
  );
}
