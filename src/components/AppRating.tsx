import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppRatingProps {
  value: number;
  count?: number;
  showStars?: boolean;
  className?: string;
}

/** Star rating — single star + number, or five stars. */
export default function AppRating({ value, count, showStars = false, className }: AppRatingProps) {
  return (
    <span
      className={cn('b2-b inline-flex items-center gap-1', className)}
      aria-label={`Rated ${value} out of 5`}
    >
      {showStars ? (
        Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            aria-hidden
            className={cn(
              'size-3.5',
              i < Math.round(value) ? 'fill-gold text-gold' : 'text-stroke-strong',
            )}
          />
        ))
      ) : (
        <Star aria-hidden className="size-3.5 fill-gold text-gold" />
      )}
      <span className="num">{value.toFixed(1)}</span>
      {count !== undefined && <span className="num font-normal text-ts">({count})</span>}
    </span>
  );
}
