'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { cn } from '@/lib/utils';

/** Main photo + selectable thumbnails. Thumbnails only show when there's more than one photo. */
export default function ProductGallery({
  photos,
  alt,
}: {
  photos: (StaticImageData | string)[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const main = photos[active];

  return (
    <div className="space-y-3 md:sticky md:top-22">
      <div className="relative aspect-square overflow-hidden rounded-card bg-primary-light sm:aspect-[4/3] md:aspect-square lg:aspect-[7/8]">
        {main && (
          <Image
            key={active}
            src={main}
            alt={alt}
            fill
            preload={active === 0}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="animate-in object-cover duration-300 fade-in"
          />
        )}
        <AppVerifiedPill overlay className="absolute top-3 left-3" />
      </div>

      {photos.length > 1 && (
        <ul className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Product photos">
          {photos.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-pressed={i === active}
                className={cn(
                  'relative block aspect-square w-full overflow-hidden rounded-xl ring-offset-2 transition focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:outline-none',
                  i === active ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100',
                )}
              >
                <Image src={p} alt="" fill sizes="100px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
