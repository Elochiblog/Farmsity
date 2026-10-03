import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
        'relative flex items-center gap-3 rounded-card border bg-surface p-4 shadow-xs sm:gap-4',
        className,
      )}
    >
      <Avatar className={cn(compact ? 'size-11' : 'size-14', 'rounded-xl')}>
        {farmer.avatarUrl && <AvatarImage src={farmer.avatarUrl} alt="" />}
        <AvatarFallback className="rounded-xl bg-primary-light font-bold text-primary">
          {initials(farmer.name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-1">
        {!compact && <AppVerifiedPill />}
        <h3 className="b1-b truncate">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0">
              {farmer.name}
            </Link>
          ) : (
            farmer.name
          )}
        </h3>
        <p className="f1-r truncate text-ts">
          {farmer.location}
          {!compact && ` · ${farmer.yearsFarming} yrs`}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <AppRating value={farmer.rating} count={farmer.ordersCount} showStars={!compact} />
          {!compact && farmer.specialties[0] && (
            <span className="f2-b rounded-full bg-gold-light px-2 py-0.5 tracking-wide text-gold-dark uppercase">
              {farmer.specialties.join(' & ')}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
