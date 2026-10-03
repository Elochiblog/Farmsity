import Link from 'next/link';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

export interface AppChoiceCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  selected?: boolean;
  className?: string;
}

/** Big tappable option — "Order Fresh Produce" / "Join as a Farmer", account-type selector. */
export default function AppChoiceCard({
  href,
  icon,
  title,
  description,
  selected,
  className,
}: AppChoiceCardProps) {
  return (
    <Link
      href={href}
      aria-current={selected || undefined}
      className={cn(
        'group flex items-center gap-4 rounded-card border-2 bg-white p-4 transition-colors hover:border-primary/20 hover:bg-primary-light focus-visible:ring-[3px] focus-visible:ring-primary/40 focus-visible:outline-none sm:p-5',
        selected ? 'border-primary' : 'border-stroke',
        className,
      )}
    >
      <AppIconTile icon={icon} />
      <div className="min-w-0 flex-1">
        <h3 className="b1-b">{title}</h3>
        <p className="b2-r text-ts">{description}</p>
      </div>
      <ArrowRight
        className="size-4 shrink-0 text-ts transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}
