import type { LucideIcon } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const tile = cva('inline-flex shrink-0 items-center justify-center rounded-xl', {
  variants: {
    tone: {
      green: 'bg-primary-light text-primary',
      solid: 'bg-primary text-white',
      gold: 'bg-gold-light text-gold-dark',
      error: 'bg-error text-white',
      neutral: 'bg-muted text-ts',
      inverse: 'bg-white/15 text-white',
    },
    size: {
      sm: 'size-9 [&_svg]:size-4',
      md: 'size-12 [&_svg]:size-5',
      lg: 'size-14 [&_svg]:size-6',
    },
  },
  defaultVariants: { tone: 'green', size: 'md' },
});

export type AppIconTileProps = { icon: LucideIcon; className?: string } & VariantProps<typeof tile>;

/** Rounded icon square — sign-up choice cards, banners, feature columns. */
export default function AppIconTile({ icon: Icon, className, ...v }: AppIconTileProps) {
  return (
    <span className={cn(tile(v), className)}>
      <Icon aria-hidden />
    </span>
  );
}
