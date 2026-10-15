import Image from 'next/image';
import Link from 'next/link';
import AppRating from '@/components/AppRating';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { cn, initials } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';

export interface AppFarmerCardProps {
  farmer: Farmer;
  href?: string;
  /** Compact row for admin lists */
  compact?: boolean;
  className?: string;
}

/** Farmer profile card — "Our Farmers", admin farmer list, produce detail. */
export default function AppFarmerCard({
  farmer,
  href,
  compact = false,
  className,
}: AppFarmerCardProps) {
  return (
    <article
      className={cn(
        'group relative flex rounded-card border bg-surface shadow-xs',
        compact
          ? 'items-center gap-3 p-4'
          : 'items-start gap-4 p-5 transition-shadow duration-300 hover:shadow-md sm:gap-5 sm:p-6',
        className,
      )}
    >
      <div
        className={cn(
          'relative shrink-0 overflow-hidden bg-primary-light',
          compact ? 'size-11 rounded-xl' : 'size-16 rounded-2xl sm:size-20',
        )}
      >
        {farmer.avatar ? (
          <Image
            src={farmer.avatar}
            alt=""
            fill
            sizes={compact ? '44px' : '80px'}
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden
            className={cn(
              'flex size-full items-center justify-center font-bold text-primary',
              compact ? 'text-sm' : 'text-lg sm:text-xl',
            )}
          >
            {initials(farmer.name)}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        {!compact && <AppVerifiedPill />}
        <h3 className={cn('b1-b truncate text-text', !compact && 'mt-2.5')}>
          {href ? (
            <Link
              href={href}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:underline"
            >
              {farmer.name}
            </Link>
          ) : (
            farmer.name
          )}
        </h3>
        <p className="f1-r mt-0.5 truncate text-ts">
          {farmer.location}
          {!compact && ` · ${farmer.yearsFarming} yrs`}
        </p>
        <div
          className={cn('flex flex-wrap items-center gap-x-3 gap-y-2', compact ? 'mt-1' : 'mt-3')}
        >
          <AppRating value={farmer.rating} count={farmer.ordersCount} showStars={!compact} />
          {!compact && farmer.specialties[0] && (
            <span className="f1-m rounded-full bg-cream px-2.5 py-1 tracking-wide text-text uppercase">
              {farmer.specialties.join(' & ')}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
