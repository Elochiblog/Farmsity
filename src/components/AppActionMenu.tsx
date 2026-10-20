'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, type ReactNode } from 'react';
import { Loader2, type LucideIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export interface AppActionMenuItem {
  label: string;
  icon?: LucideIcon;
  /** Second line under the label */
  description?: string;
  /** Renders a link (highlighted when it's the current page); otherwise use `onSelect` */
  href?: string;
  onSelect?: () => void;
  variant?: 'default' | 'destructive';
  disabled?: boolean;
  /** Spinner instead of the icon; the item is disabled while loading */
  loading?: boolean;
  /** Keep the menu open after selecting (e.g. to show `loading`) */
  keepOpen?: boolean;
}

export interface AppActionMenuProps {
  /** A single focusable element (usually a <button>) — it receives the open/close behaviour */
  trigger: ReactNode;
  /** Each inner array is a group; groups are separated by a divider */
  groups: AppActionMenuItem[][];
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Accessible name for the menu */
  label?: string;
  className?: string;
}

/**
 * Dropdown action menu: avatar menus, row "⋯" menus, etc. Built on Radix, so keyboard navigation
 * (arrows, Home/End, type-ahead, Esc) and focus return are handled.
 */
export default function AppActionMenu({
  trigger,
  groups,
  align = 'end',
  side = 'bottom',
  label,
  className,
}: AppActionMenuProps) {
  const pathname = usePathname();
  const visible = groups.filter((g) => g.length > 0);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        side={side}
        sideOffset={8}
        aria-label={label}
        className={cn('w-64 rounded-2xl border-stroke p-1.5 shadow-lg shadow-black/5', className)}
      >
        {visible.map((group, gi) => (
          <Fragment key={gi}>
            {gi > 0 && <DropdownMenuSeparator className="mx-1 my-1.5" />}
            <DropdownMenuGroup>
              {group.map((item) => (
                <ActionItem
                  key={item.href ?? item.label}
                  item={item}
                  active={!!item.href && pathname === item.href}
                />
              ))}
            </DropdownMenuGroup>
          </Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ActionItem({ item, active }: { item: AppActionMenuItem; active: boolean }) {
  const destructive = item.variant === 'destructive';
  const Icon = item.loading ? Loader2 : item.icon;

  const body = (
    <>
      {Icon && (
        <span
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors',
            destructive
              ? 'bg-error-light text-error!'
              : active
                ? 'bg-primary text-white!'
                : 'bg-muted text-ts! group-focus/item:bg-white group-focus/item:text-primary!',
          )}
        >
          <Icon
            className={cn('size-4 text-current!', item.loading && 'animate-spin')}
            aria-hidden
          />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className={cn('block truncate', active ? 'b2-b' : 'b2-m')}>{item.label}</span>
        {item.description && (
          <span
            className={cn('f1-r mt-0.5 block truncate', destructive ? 'text-error/70' : 'text-ts')}
          >
            {item.description}
          </span>
        )}
      </span>
    </>
  );

  return (
    <DropdownMenuItem
      variant={destructive ? 'destructive' : 'default'}
      disabled={item.disabled || item.loading}
      asChild={!!item.href}
      onSelect={(e) => {
        if (item.keepOpen) e.preventDefault();
        item.onSelect?.();
      }}
      className={cn(
        'group/item min-h-11 cursor-pointer gap-3 rounded-xl px-2 py-1.5',
        active ? 'text-primary' : 'text-text',
        destructive && 'text-error',
      )}
    >
      {item.href ? (
        <Link href={item.href} aria-current={active ? 'page' : undefined}>
          {body}
        </Link>
      ) : (
        body
      )}
    </DropdownMenuItem>
  );
}
