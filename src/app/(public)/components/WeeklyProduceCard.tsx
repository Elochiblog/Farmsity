import AppPhotoSlot from '@/components/AppPhotoSlot';
import AppPrice from '@/components/AppPrice';
import type { weeklyProduce } from '../data/landing.data';

/**
 * Homepage produce tile: photo, name, farm and town, and the price. No basket button before launch:
 * the section's "Join the waitlist to order" is the way in.
 */
export default function WeeklyProduceCard({ item }: { item: (typeof weeklyProduce)[number] }) {
  return (
    <article className="flex w-full flex-col overflow-hidden rounded-card border bg-surface shadow-xs">
      <AppPhotoSlot
        src={item.photo.src}
        label={item.photo.label}
        position={item.photo.position}
        sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
        className="aspect-[3/2]"
      />
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        {item.harvestDay && (
          <p className="f1-m mb-1.5 flex items-center gap-1.5 text-primary">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-secondary" />
            Picked {item.harvestDay}
          </p>
        )}
        <h3 className="b1-b text-text">{item.name}</h3>
        <p className="f1-r mt-0.5 text-ts">{item.farm}</p>
        <AppPrice
          kobo={item.priceKobo}
          unit={item.unit}
          className="mt-auto pt-3 text-text [&>span]:font-normal"
        />
      </div>
    </article>
  );
}
