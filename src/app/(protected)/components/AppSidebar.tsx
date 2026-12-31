'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/AppLogo';
import AppLogoutButton from '@/components/AppLogoutButton';
import { isNavActive, type NavItem } from '@/lib/config/nav.config';
import { cn } from '@/lib/utils';

export interface AppSidebarProps {
  nav: NavItem[];
  badge?: string;
  /** Called after a link is clicked (closes the mobile drawer) */
  onNavigate?: () => void;
}

/**
 * Farm-green sidebar with cream text: logo with the portal name under it, nav links, Log out pinned to the bottom.
 * Desktop + mobile drawer.
 */
export default function AppSidebar({ nav, badge, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col bg-primary text-cream/85">
      <div className="px-6 pt-7 pb-8">
        <AppLogo tone="inverse" href={null} className="h-8" />
        {badge && <p className="b2-r mt-2 text-cream/70">{badge}</p>}
      </div>

      <nav aria-label="Main" className="flex flex-1 flex-col gap-1 overflow-y-auto px-3">
        {nav.map((item) => {
          const active = isNavActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'b1-m flex items-center gap-3.5 rounded-xl px-3.5 py-3 transition-colors',
                active
                  ? 'bg-white/15 text-cream'
                  : 'text-cream/80 hover:bg-white/10 hover:text-cream',
              )}
            >
              <item.icon className="size-5" aria-hidden />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/15 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <AppLogoutButton />
      </div>
    </div>
  );
}
