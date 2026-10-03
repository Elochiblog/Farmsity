import { cn } from '@/lib/utils';
import type { StockStatus } from '@/types/catalogue.types';

const MAP: Record<StockStatus, { label: string; dot: string; text: string }> = {
  in_stock: { label: 'In Stock', dot: 'bg-secondary', text: 'text-primary' },
  low_stock: { label: 'Low Stock', dot: 'bg-gold', text: 'text-gold-dark' },
  out_of_stock: { label: 'Out of Stock', dot: 'bg-disabled', text: 'text-ts' },
};

/** Coloured dot + stock label on produce cards. */
export default function AppStockIndicator({
  status,
  className,
}: {
  status: StockStatus;
  className?: string;
}) {
  const s = MAP[status];
  return (
    <span className={cn('f1-b inline-flex items-center gap-1.5', s.text, className)}>
      <span aria-hidden className={cn('size-1.5 rounded-full', s.dot)} />
      {s.label}
    </span>
  );
}
