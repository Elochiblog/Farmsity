'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isNavActive, type NavItem } from '@/lib/config/nav.config';
import { cn } from '@/lib/utils';

/**
 * Dashboard-only, PHONE-only tab bar fixed to the bottom of the screen (like a mobile app's tabs).
 * Shows the nav items flagged `mobileTab` (max 5). Hidden from `lg`, where AppSidebar takes over.
 * Not the public site header — that is AppHeader.
 */
export default function AppBottomNav({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const tabs = nav.filter((n) => n.mobileTab).slice(0, 5);
  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-white pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden"
    >
      <ul
        className="grid"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
      >
        {tabs.map((t) => {
          const active = isNavActive(pathname, t.href);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-label={t.tabLabel ? t.title : undefined}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'f2-m flex min-w-0 flex-col items-center gap-1 px-1 py-2.5',
                  active ? 'text-primary' : 'text-ts',
                )}
              >
                <t.icon className="size-5" aria-hidden />
                <span className="max-w-full truncate">{t.tabLabel ?? t.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
