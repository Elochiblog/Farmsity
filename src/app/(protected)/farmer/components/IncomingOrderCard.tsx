import type { LucideIcon } from 'lucide-react';
import { Clock } from 'lucide-react';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

export interface IncomingOrderCardProps {
  id: string;
  /** "Roma Tomatoes — 8 kg" */
  title: string;
  buyer: string;
  due: string;
  icon: LucideIcon;
  /** Green tint + solid icon for orders that need the farmer */
  highlight?: boolean;
  /** Pill next to the title ("New", "Ready for pickup") */
  badge?: React.ReactNode;
  /** Extra line under the buyer ("Harvest by … · You earn …") */
  meta?: React.ReactNode;
  /** Buttons (Accept / Decline / Mark ready) */
  actions?: React.ReactNode;
}

/** One farmer order — dashboard + My Orders. Stacks on phones; actions sit right from `sm`. */
export default function IncomingOrderCard({
  id,
  title,
  buyer,
  due,
  icon,
  highlight,
  badge,
  meta,
  actions,
}: IncomingOrderCardProps) {
  return (
    <article
      aria-label={`${title} for ${buyer}`}
      className={cn(
        'grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 rounded-card border p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-4',
        highlight
          ? 'border-primary/20 bg-surface bg-linear-to-r from-primary-light to-primary-light'
          : 'bg-surface',
      )}
    >
      <AppIconTile icon={icon} tone={highlight ? 'solid' : 'neutral'} size="sm" />
      <div className="min-w-0">
        <p className="b1-b flex flex-wrap items-center gap-x-2 gap-y-1 text-text">
          {title}
          {badge}
        </p>
        <p className="f1-r text-ts">
          From {buyer} · <span className="num">{id}</span>
        </p>
        {meta && <p className="f1-m mt-1 text-text">{meta}</p>}
      </div>
      <div className="col-span-2 flex flex-wrap items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end">
        <span className="f1-m inline-flex items-center gap-1 text-ts">
          <Clock className="size-3.5" aria-hidden /> {due}
        </span>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </article>
  );
}
