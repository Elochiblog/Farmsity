'use client';

import type { AppUserMenuProps } from '@/components/AppUserMenu';
import AppBottomNav from './AppBottomNav';
import AppTopbar from './AppTopbar';
import AppSidebar from './AppSidebar';
import { accountMenu, getNav } from '@/lib/config/nav.config';
import type { Role } from '@/types/auth.types';

export interface DashboardShellProps {
  portal: Role;
  /** Show business-only nav items (buyer portal, business accounts) */
  showBusinessTools?: boolean;
  badge?: string;
  user: AppUserMenuProps['user'];
  children: React.ReactNode;
}

/**
 * Shared frame for the buyer, farmer and admin dashboards.
 * Fixed sidebar (with Log out) from `lg`; sticky top bar with the avatar menu on every size;
 * drawer + bottom tabs on phones.
 * Nav is resolved here on the client because it holds icon components
 * (functions can't be passed from a server layout as props).
 */
export default function DashboardShell({
  portal,
  showBusinessTools = false,
  badge,
  user,
  children,
}: DashboardShellProps) {
  const nav = getNav(portal, showBusinessTools);
  return (
    <div className="min-h-dvh bg-muted print:bg-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block print:hidden">
        <AppSidebar portal={portal} nav={nav} badge={badge} />
      </aside>
      <div className="lg:pl-60 print:pl-0">
        <AppTopbar
          sidebar={{ portal, nav, badge }}
          userMenu={{ user, links: accountMenu[portal] }}
        />
        <main className="pb-24 lg:pb-10 print:p-0">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 print:max-w-none print:p-0">
            {children}
          </div>
        </main>
      </div>
      <AppBottomNav nav={nav} />
    </div>
  );
}
