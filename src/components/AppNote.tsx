import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const TONE = {
  /** Helpful info, reassurance ("Your money is held until delivery") */
  green: 'bg-primary-light text-primary',
  /** Good to know ("No bank details yet") */
  cream: 'bg-cream/60 text-text',
  /** Time-sensitive ("Respond by Mon 9 Nov, 10pm") */
  gold: 'bg-gold-light text-text',
} as const;

/** Small note box — auth screens and the farmer portal. */
export default function AppNote({
  icon: Icon,
  tone = 'green',
  title,
  children,
  className,
}: {
  icon?: LucideIcon;
  tone?: keyof typeof TONE;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'b2-r flex items-start gap-3 rounded-xl px-4 py-3.5 sm:text-base sm:leading-7',
        TONE[tone],
        title && 'px-5 py-5 sm:px-6',
        className,
      )}
    >
      {Icon && (
        <Icon
          className={cn(
            'mt-0.5 size-5 shrink-0 sm:mt-1',
            tone === 'cream' && 'text-text',
            tone === 'gold' && 'text-gold',
          )}
          aria-hidden
        />
      )}
      <div className="min-w-0">
        {title && (
          <p className={cn('b1-b sm:text-lg', tone === 'gold' ? 'text-gold-dark' : 'text-current')}>
            {title}
          </p>
        )}
        <div className={cn(title && (tone === 'green' ? 'mt-1' : 'mt-1 text-ts'))}>{children}</div>
      </div>
    </div>
  );
}
