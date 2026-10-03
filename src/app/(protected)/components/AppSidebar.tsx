'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppLogo from '@/components/AppLogo';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { isNavActive, type NavItem } from '@/lib/config/nav.config';
import { cn, initials } from '@/lib/utils';
import type { Role } from '@/types/auth.types';

export interface AppSidebarProps {
  portal: Role;
  nav: NavItem[];
  badge?: string;
  user: { name: string; subtitle?: string };
  /** Called after a link is clicked (closes the mobile drawer) */
  onNavigate?: () => void;
}

/** Dark sidebar: logo, portal badge, nav links, user + sign out. Used on desktop and inside the mobile drawer. */
export default function AppSidebar({ portal, nav, badge, user, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  return (
    <div
      className={cn(
        'flex h-full flex-col text-white/80',
        portal === 'farmer' ? 'bg-forest' : 'bg-soil',
      )}
    >
      <div className="space-y-3 px-5 pt-6 pb-5">
        <AppLogo tone="white" href={null} />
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
                  ? 'bg-white/10 text-white'
                  : 'text-white/70 hover:bg-white/5 hover:text-white',
              )}
            >
              <item.icon className="size-[18px]" aria-hidden />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 border-t border-white/10 px-5 py-4">
        <Avatar className="size-9">
          <AvatarFallback className="bg-primary text-xs font-bold text-white">
            {initials(user.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="b2-b truncate text-white">{user.name}</p>
          {user.subtitle && <p className="f1-r truncate text-white/60">{user.subtitle}</p>}
        </div>
        <AppButton
          variant="ghost"
          size="icon-sm"
          href="/sign-in"
          aria-label="Sign out"
          className="text-white/70 hover:bg-white/10 hover:text-white"
        >
          <LogOut />
        </AppButton>
      </div>
    </div>
  );
}
