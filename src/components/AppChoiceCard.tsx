import Link from 'next/link';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

export interface AppChoiceCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  /** The suggested path: tinted card, green border, solid icon */
  highlight?: boolean;
  className?: string;
}

/** Big tappable path — "Order fresh produce" / "Join as a farmer" on Get started. */
export default function AppChoiceCard({
  href,
  icon,
  title,
  description,
  highlight,
  className,
}: AppChoiceCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group flex items-center gap-4 rounded-card border-2 p-4 transition-colors focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:outline-none sm:gap-5 sm:p-5',
        highlight
          ? 'border-primary bg-primary-light hover:bg-primary/15'
          : 'border-stroke bg-white hover:border-primary/30 hover:bg-primary-light',
        className,
      )}
    >
      <AppIconTile icon={icon} tone={highlight ? 'solid' : 'green'} size="lg" />
      <div className="min-w-0 flex-1">
        <h2 className="b1-b text-text sm:text-lg">{title}</h2>
        <p className="b2-r mt-1 text-ts">{description}</p>
      </div>
      <ArrowRight
        className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}
