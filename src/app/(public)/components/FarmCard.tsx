import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { initials } from '@/lib/utils';
import type { Farmer } from '@/types/catalogue.types';

const LIVESTOCK: Record<NonNullable<Farmer['raises']>[number], string> = {
  poultry: 'Poultry',
  eggs: 'Eggs',
  fish: 'Fish',
  goats: 'Goats',
};

/** What a farm grows or raises, as tags: its crops, then its livestock */
export const farmTags = (f: Farmer) => [
  ...(f.produce ?? []),
  ...(f.raises ?? []).map((r) => LIVESTOCK[r]),
];

/** "December 2026" */
export const visitedLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

/**
 * A farm card, as the review sets it out: farm name, town, what it grows or raises and when our team
 * visited. The initials stand in for a photo until the farmer agrees to one. No ratings, sales claims
 * or badges.
 */
export default function FarmCard({ farm }: { farm: Farmer }) {
  return (
    <article className="relative flex h-full gap-4 rounded-card border bg-surface p-4 shadow-xs transition-shadow duration-300 focus-within:ring-[3px] focus-within:ring-primary/30 hover:shadow-md sm:p-5">
      <span
        aria-hidden
        className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-extrabold tracking-tight text-white/90 sm:size-20 sm:text-2xl"
      >
        {initials(farm.name)}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="b1-b text-text">
          {/* The whole card is the link */}
          <Link
            href={`/farmers/${farm.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {farm.name}
          </Link>
        </h3>
        <p className="f1-r mt-1 flex items-center gap-1.5 text-ts">
          <MapPin className="size-3.5 shrink-0" aria-hidden />
          {farm.location}
        </p>
        <ul aria-label="Grows or raises" className="mt-3 flex flex-wrap gap-1.5">
          {farmTags(farm).map((t) => (
            <li key={t} className="f1-m rounded-full bg-cream px-2.5 py-1 text-text">
              {t}
            </li>
          ))}
        </ul>
        {farm.visitedOn && (
          <p className="f1-r mt-3 text-ts">Visited by our team in {visitedLabel(farm.visitedOn)}</p>
        )}
      </div>
    </article>
  );
}
