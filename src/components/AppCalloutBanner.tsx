import type { LucideIcon } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

const banner = cva(
  'flex flex-col gap-4 rounded-card border p-4 sm:flex-row sm:items-center sm:p-6',
  {
    variants: {
      tone: {
        // tint is layered over white so the 10% primary-light stays clean on grey backgrounds
        tint: 'border-primary/20 bg-surface bg-linear-to-r from-primary-light to-primary-light', // "Order on the way"
        dark: 'border-soil bg-soil text-white', // dark promo banner
        alert: 'border-error/30 bg-error-light', // Active quality flags
        warm: 'border-cream-stroke bg-cream/60', // Standing order active
      },
    },
    defaultVariants: { tone: 'tint' },
  },
);

const ICON_TONE = { tint: 'solid', dark: 'inverse', alert: 'error', warm: 'gold' } as const;

export type AppCalloutBannerProps = {
  icon?: LucideIcon;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
} & VariantProps<typeof banner>;

/** Full-width highlight strip with icon, text and a CTA. */
export default function AppCalloutBanner({
  icon,
  eyebrow,
  title,
  description,
  action,
  tone,
  className,
}: AppCalloutBannerProps) {
  return (
    <section className={cn(banner({ tone }), className)}>
      {icon && <AppIconTile icon={icon} tone={ICON_TONE[tone ?? 'tint']} />}
      <div className="min-w-0 flex-1 space-y-1">
        {eyebrow}
        <h2 className={cn(tone === 'dark' ? 'h5-b' : 'b1-b')}>{title}</h2>
        {description && (
          <p className={cn('b2-r', tone === 'dark' ? 'text-white/70' : 'text-ts')}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </section>
  );
}
