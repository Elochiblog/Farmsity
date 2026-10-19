import Link from 'next/link';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import AppIconTile from '@/components/AppIconTile';
import { cn } from '@/lib/utils';

export interface AppSettingsRowProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  /** Navigate… */
  href?: string;
  /** …or open something (modal, sheet) */
  onClick?: () => void;
  className?: string;
}

/** Tappable settings card — icon tile, title + description, chevron. */
export default function AppSettingsRow({
  icon,
  title,
  description,
  href,
  onClick,
  className,
}: AppSettingsRowProps) {
  const classes = cn(
    'group flex w-full items-center gap-4 rounded-card border bg-surface p-4 text-left shadow-xs transition-colors outline-none hover:border-primary/30 hover:bg-primary-light/40 focus-visible:ring-[3px] focus-visible:ring-primary/30 sm:p-5',
    className,
  );
  const inner = (
    <>
      <AppIconTile icon={icon} size="sm" className="size-11 [&_svg]:size-5" />
      <span className="min-w-0 flex-1">
        <span className="b1-b block text-text">{title}</span>
        {description && <span className="f1-r block text-ts">{description}</span>}
      </span>
      <ChevronRight
        className="size-4 shrink-0 text-ts transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </>
  );
  return href ? (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cn(classes, 'cursor-pointer')}>
      {inner}
    </button>
  );
}
