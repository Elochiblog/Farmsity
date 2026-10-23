'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import AppLogoutButton from '@/components/AppLogoutButton';
import { isNavActive, type NavItem } from '@/lib/config/nav.config';
import { cn } from '@/lib/utils';
import type { Role } from '@/types/auth.types';

export interface AppSidebarProps {
  portal: Role;
  nav: NavItem[];
  badge?: string;
  /** Called after a link is clicked (closes the mobile drawer) */
  onNavigate?: () => void;
}

/** Dark sidebar: logo, portal badge, nav links, Log out pinned to the bottom. Desktop + mobile drawer. */
export default function AppSidebar({ portal, nav, badge, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  return (
    <div
      className={cn(
        'flex h-full flex-col text-white/80',
        portal === 'farmer' ? 'bg-forest' : 'bg-soil',
      )}
    >
      <div className="space-y-3 px-5 pt-6 pb-5">
        <AppLogo tone="inverse" href={null} />
        {badge && (
          <span className="f2-b inline-flex rounded-md bg-primary/30 px-2.5 py-1 tracking-wider text-white uppercase">
            {badge}
          </span>
        )}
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
                'b2-m flex items-center gap-3 rounded-btn-radius px-3 py-2.5 transition-colors',
                active
                  ? 'bg-white/10 font-semibold text-white'
                  : 'text-white/70 hover:bg-white/5 hover:text-white',
              )}
            >
              <item.icon className="size-[18px]" aria-hidden />
              <span className="flex-1">{item.title}</span>
              {active && <ChevronRight className="size-4 text-white/60" aria-hidden />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <AppLogoutButton />
      </div>
    </div>
  );
}
