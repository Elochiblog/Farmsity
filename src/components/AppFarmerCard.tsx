import Image from 'next/image';
import Link from 'next/link';
import AppAvatar from '@/components/AppAvatar';
import AppRating from '@/components/AppRating';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { cn, initials } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';

export interface AppFarmerCardProps {
  farmer: Farmer;
  href?: string;
  /**
   * card → public profile card ("Our Farmers")
   * row  → frameless row for one divided list (admin dashboard)
   * tile → small framed card for grids (admin Verified Farmers)
   */
  variant?: 'card' | 'row' | 'tile';
  className?: string;
}

/** Farmer profile card — "Our Farmers", admin dashboard list, admin Verified Farmers grid. */
export default function AppFarmerCard({
  farmer,
  href,
  variant = 'card',
  className,
}: AppFarmerCardProps) {
  const name = href ? (
    <Link
      href={href}
      className="after:absolute after:inset-0 after:rounded-card focus-visible:underline"
    >
      {farmer.name}
    </Link>
  ) : (
    farmer.name
  );

  // Row and tile are their own @container, so they go inline once the card itself is wide enough
  // rather than at a screen breakpoint (they sit in half-width columns and 2-up grids).
  if (variant === 'row') {
    return (
      <article className={cn('@container relative', className)}>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 p-4 @md:grid-cols-[auto_minmax(0,1fr)_auto_auto] @md:gap-x-4">
          <AppAvatar
            name={farmer.name}
            src={farmer.avatar}
            shape="rounded"
            className="row-span-3 self-start @md:row-span-1 @md:self-center"
          />
          <div className="min-w-0">
            <h3 className="b2-b break-words text-text">{name}</h3>
            <p className="f1-r truncate text-ts">{farmer.location.split(',')[0]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 @md:flex-col @md:items-end">
            <AppRating value={farmer.rating} showStars />
            <span className="f1-r num text-ts">{farmer.ordersCount} orders</span>
          </div>
          {farmer.verified && <AppVerifiedPill className="col-start-2 @md:col-start-auto" />}
        </div>
      </article>
    );
  }

  if (variant === 'tile') {
    return (
      <article
        className={cn('@container relative rounded-card border bg-surface shadow-xs', className)}
      >
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 p-4 sm:p-5 @sm:grid-cols-[auto_minmax(0,1fr)_auto] @sm:gap-x-4">
          <AppAvatar
            name={farmer.name}
            src={farmer.avatar}
            shape="rounded"
            className="row-span-2 self-start @sm:row-span-1 @sm:self-center"
          />
          <div className="min-w-0">
            <h3 className="b2-b break-words text-text">{name}</h3>
            <p className="f1-r truncate text-ts">{farmer.location}</p>
            <AppRating
              value={farmer.rating}
              count={farmer.ordersCount}
              showStars
              className="mt-1"
            />
          </div>
          {farmer.verified && <AppVerifiedPill className="col-start-2 @sm:col-start-auto" />}
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'group relative flex items-start gap-4 rounded-card border bg-surface p-5 shadow-xs transition-shadow duration-300 hover:shadow-md sm:gap-5 sm:p-6',
        className,
      )}
    >
      <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-primary-light sm:size-20">
        {farmer.avatar ? (
          <Image src={farmer.avatar} alt="" fill sizes="80px" className="object-cover" />
        ) : (
          <span
            aria-hidden
            className="flex size-full items-center justify-center text-lg font-bold text-primary sm:text-xl"
          >
            {initials(farmer.name)}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <AppVerifiedPill />
        <h3 className="b1-b mt-2.5 truncate text-text">{name}</h3>
        <p className="f1-r mt-0.5 truncate text-ts">
          {farmer.location} · {farmer.yearsFarming} yrs
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <AppRating value={farmer.rating} count={farmer.ordersCount} />
          {farmer.specialties[0] && (
            <span className="f1-m rounded-full bg-cream px-2.5 py-1 tracking-wide text-text uppercase">
              {farmer.specialties.join(' & ')}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
