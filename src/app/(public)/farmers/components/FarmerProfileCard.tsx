import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppRating from '@/components/AppRating';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { initials } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';

/** Directory card — portrait strip, verified pill, bio, crop tags, profile link. */
export default function FarmerProfileCard({ farmer }: { farmer: Farmer }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-card border bg-surface shadow-xs transition-shadow duration-300 hover:shadow-md sm:flex-row">
      <div className="relative h-48 shrink-0 bg-gradient-to-br from-primary to-primary-dark sm:h-auto sm:w-36 lg:w-32 xl:w-36">
        {farmer.avatar ? (
          <Image
            src={farmer.avatar}
            alt={`Portrait of ${farmer.name}`}
            fill
            sizes="(min-width: 640px) 144px, 100vw"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-full items-center justify-center text-4xl font-extrabold tracking-tight text-white/90"
          >
            {initials(farmer.name)}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6 lg:p-7">
        {farmer.verified && <AppVerifiedPill className="self-start" />}
        <h3 className="h5-b mt-3 text-text">{farmer.name}</h3>
        <p className="f1-r mt-1 flex items-center gap-1.5 text-ts">
          <MapPin className="size-3.5 shrink-0" aria-hidden />
          {farmer.location} · {farmer.yearsFarming} years farming
        </p>
        <AppRating value={farmer.rating} count={farmer.ordersCount} showStars className="mt-3" />
        {farmer.bio && <p className="b2-r mt-4 text-pretty text-ts">{farmer.bio}</p>}
        {farmer.produce && farmer.produce.length > 0 && (
          <ul aria-label="Grows" className="mt-4 flex flex-wrap gap-2">
            {farmer.produce.map((p) => (
              <li
                key={p}
                className="f1-m rounded-full bg-cream px-2.5 py-1 tracking-wide text-text uppercase"
              >
                {p}
              </li>
            ))}
          </ul>
        )}
        <div aria-hidden className="min-h-5 flex-1" />
        <AppButton
          variant="outline"
          href={`/farmers/${farmer.slug}`}
          endIcon={<ArrowRight />}
          aria-label={`View ${farmer.name}'s profile`}
          className="self-start"
        >
          View profile
        </AppButton>
      </div>
    </article>
  );
}
