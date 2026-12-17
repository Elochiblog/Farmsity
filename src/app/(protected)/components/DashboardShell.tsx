'use client';

import type { AppUserMenuProps } from '@/components/AppUserMenu';
import AppBottomNav from './AppBottomNav';
import AppTopbar from './AppTopbar';
import AppSidebar from './AppSidebar';
import VerifyEmailBanner from './VerifyEmailBanner';
import { accountMenu, forAccount, getNav } from '@/lib/config/nav.config';
import { cn } from '@/lib/utils';
import type { Role } from '@/types/auth.types';

export interface DashboardShellProps {
  portal: Role;
  /** Show business-only nav items (buyer portal, business accounts) */
  showBusinessTools?: boolean;
  /** Line under the sidebar logo, e.g. "Operations console" */
  badge?: string;
  /**
   * Where the sticky top bar (menu drawer, search, basket, avatar) shows. Pages always carry
   * their own header; the sidebar covers navigation from `lg`, the bottom tabs below it.
   * - desktop: from `lg` only (buyer: search, basket and avatar next to the sidebar)
   * - mobile: below `lg` only (Ops console: the drawer reaches sections the tabs can't)
   * - none: never (farmer portal: Log out sits in the sidebar and on Settings)
   */
  topbar: 'desktop' | 'mobile' | 'none';
  /** Wider content column for data-heavy pages (Ops console) */
  wide?: boolean;
  user: AppUserMenuProps['user'];
  /** The signed-in user's email while it's unconfirmed: shows the "confirm your email" banner */
  unverifiedEmail?: string;
  children: React.ReactNode;
}

/**
 * Shared frame for the buyer, farmer and admin dashboards: fixed dark sidebar from `lg`, bottom
 * tabs below it, and an optional top bar. Nav is resolved here on the client because it holds
 * icon components (functions can't be passed from a server layout as props).
 */
export default function DashboardShell({
  portal,
  showBusinessTools = false,
  badge,
  topbar,
  wide = false,
  user,
  unverifiedEmail,
  children,
}: DashboardShellProps) {
  const nav = getNav(portal, showBusinessTools);
  const links = forAccount(accountMenu[portal], showBusinessTools);
  // No top bar on phones: the page header sits under the notch, so pad for it.
  const phoneHeader = topbar !== 'mobile';

  return (
    <div className="min-h-dvh bg-background print:bg-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block print:hidden">
        <AppSidebar nav={nav} badge={badge} />
      </aside>
      <div className="lg:pl-60 print:pl-0">
        {topbar !== 'none' && (
          <div
            className={cn(
              'sticky top-0 z-30',
              topbar === 'desktop' ? 'hidden lg:block' : 'lg:hidden',
            )}
          >
            <AppTopbar
              portal={portal}
              sidebar={{ nav, badge }}
              userMenu={{ user, links }}
              wide={wide}
            />
          </div>
        )}
        <main className="pb-24 lg:pb-12 print:p-0">
          <div
            className={cn(
              'mx-auto w-full px-4 pb-6 sm:px-6 lg:px-8 lg:pt-10 xl:px-10 print:max-w-none print:p-0',
              wide ? 'max-w-[90rem]' : 'max-w-7xl',
              phoneHeader ? 'pt-[max(1.25rem,env(safe-area-inset-top))]' : 'pt-6',
            )}
          >
            {unverifiedEmail && <VerifyEmailBanner email={unverifiedEmail} />}
            {children}
          </div>
        </main>
      </div>
      <AppBottomNav nav={nav} />
    </div>
  );
}
