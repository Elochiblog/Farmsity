import Image, { type StaticImageData } from 'next/image';
import { cn, initials } from '@/lib/utils';

const SIZES = {
  sm: { box: 'size-9 text-xs', px: 36 },
  md: { box: 'size-12 text-base', px: 48 },
  lg: { box: 'size-16 text-xl sm:size-20 sm:text-2xl', px: 80 },
  xl: { box: 'size-24 text-3xl sm:size-40 sm:text-5xl', px: 160 },
} as const;

/** Photo, or initials on brand green when there's no photo (we never use stock faces). */
export default function AppAvatar({
  name,
  src,
  size = 'md',
  shape = 'circle',
  className,
}: {
  name: string;
  src?: StaticImageData | string;
  size?: keyof typeof SIZES;
  shape?: 'circle' | 'rounded';
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <span
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden bg-linear-to-br from-primary to-primary-dark font-extrabold tracking-tight text-white',
        shape === 'circle' ? 'rounded-full' : 'rounded-2xl',
        s.box,
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={`Photo of ${name}`}
          fill
          sizes={`${s.px}px`}
          className="object-cover"
        />
      ) : (
        <span aria-hidden>{initials(name)}</span>
      )}
    </span>
  );
}
