import Image, { type StaticImageData } from 'next/image';
import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppPhotoSlotProps {
  /** Real photo. Leave empty to show the labelled placeholder (brand brief: no stock imagery). */
  src?: StaticImageData | string;
  /** Alt text for the photo, and the caption shown in the placeholder until a photo exists */
  label: string;
  /** Pass a Tailwind `sizes` hint when the slot is narrower than the screen */
  sizes?: string;
  /** CSS object-position — keeps faces / the subject in frame when the photo is cropped */
  position?: string;
  /** Above the fold: load straight away instead of lazily */
  eager?: boolean;
  /** Largest above-the-fold image (LCP): preload it */
  preload?: boolean;
  quality?: 75 | 90;
  className?: string;
}

/**
 * Photo frame. Shows the real photo when `src` is given; otherwise a cream placeholder that names
 * the photo still needed (e.g. "REAL PHOTO ONLY: a farmer on their own farm"). Size it with an
 * aspect-ratio or height class.
 */
export default function AppPhotoSlot({
  src,
  label,
  sizes = '100vw',
  position,
  eager,
  preload,
  quality,
  className,
}: AppPhotoSlotProps) {
  return (
    <div className={cn('relative overflow-hidden bg-cream', className)}>
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          sizes={sizes}
          loading={eager || preload ? 'eager' : undefined}
          preload={preload}
          quality={quality}
          style={position ? { objectPosition: position } : undefined}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={label}
          className="flex size-full flex-col items-center justify-center gap-2 p-4 text-center"
        >
          <Leaf className="size-4 shrink-0 text-secondary sm:size-5" aria-hidden />
          <span aria-hidden className="f1-r max-w-[32ch] text-ts">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
