import { COMMISSION_LABEL, afterCommission, commissionOf } from '@/lib/farmer/money';
import { cn, formatNaira } from '@/lib/utils';

/** Order value − Farmsity commission = You receive. Request page, Today, How pricing works. */
export default function MoneyBreakdown({
  orderKobo,
  orderLabel = 'Order value',
  showRate,
  divided = true,
  className,
}: {
  orderKobo: number;
  orderLabel?: React.ReactNode;
  /** "Farmsity commission (5%)" */
  showRate?: boolean;
  /** Line above "You receive" */
  divided?: boolean;
  className?: string;
}) {
  return (
    <dl className={cn('b1-r space-y-2.5', className)}>
      <div className="flex items-baseline justify-between gap-4 text-text">
        <dt>{orderLabel}</dt>
        <dd className="num font-medium">{formatNaira(orderKobo)}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 text-ts">
        <dt>Farmsity commission{showRate && ` (${COMMISSION_LABEL})`}</dt>
        <dd className="num">−{formatNaira(commissionOf(orderKobo))}</dd>
      </div>
      <div
        className={cn(
          'flex items-baseline justify-between gap-4',
          divided && 'mt-3 border-t pt-3.5',
        )}
      >
        <dt className="b1-b text-text lg:text-lg">You receive</dt>
        <dd className="num h5-b text-primary">{formatNaira(afterCommission(orderKobo))}</dd>
      </div>
    </dl>
  );
}
