import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppStatCardProps {
  label: string;
  value: React.ReactNode;
  icon?: LucideIcon;
  /** "highlight" = solid green card (first KPI in every dashboard) */
  tone?: 'default' | 'highlight';
  hint?: React.ReactNode;
  /** Small uppercase label, no shadow (farmer portal) */
  caps?: boolean;
  className?: string;
}

/** KPI tile used on all four dashboards. */
export default function AppStatCard({
  label,
  value,
  icon: Icon,
  tone = 'default',
  hint,
  caps,
  className,
}: AppStatCardProps) {
  const hl = tone === 'highlight';
  return (
    <div
      className={cn(
        '@container flex min-w-0 flex-col gap-3 rounded-card border p-4 sm:p-5',
        hl ? 'border-primary bg-primary text-white' : 'bg-surface',
        !hl && !caps && 'shadow-xs',
        caps && 'gap-2 sm:p-6',
        className,
      )}
    >
      {Icon && <Icon aria-hidden className={cn('size-5', hl ? 'text-white/80' : 'text-primary')} />}
      <p
        className={cn(
          caps ? 'f1-m tracking-wide uppercase' : 'b2-m',
          hl ? 'text-white/80' : 'text-ts',
        )}
      >
        {label}
      </p>
      {/* Narrow tiles (2-up on small phones) get a smaller value instead of cutting it off */}
      <p className="num h3-b break-words @max-[9rem]:text-xl">{value}</p>
      {hint && (
        <p className={cn(caps ? 'b2-r' : 'f1-m', hl ? 'text-white/70' : 'text-ts')}>{hint}</p>
      )}
    </div>
  );
}
