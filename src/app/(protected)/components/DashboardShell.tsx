'use client';

import AppBottomNav from './AppBottomNav';
import AppSidebar from './AppSidebar';
import AppTopbar from './AppTopbar';
import { getNav } from '@/lib/config/nav.config';
import type { Role } from '@/types/auth.types';

export interface DashboardShellProps {
  portal: Role;
  /** Show vendor-only nav items (buyer portal, vendor accounts) */
  showVendorTools?: boolean;
  badge?: string;
  user: { name: string; subtitle?: string };
  children: React.ReactNode;
}

/**
 * Shared frame for the buyer, farmer and admin dashboards.
 * Mobile-first: top bar + drawer + bottom tabs; fixed sidebar from `lg`.
 * Nav is resolved here on the client because it holds icon components
 * (functions can't be passed from a server layout as props).
 */
export default function DashboardShell({
  portal,
  showVendorTools = false,
  badge,
  user,
  children,
}: DashboardShellProps) {
  const nav = getNav(portal, showVendorTools);
  return (
    <div className="min-h-dvh bg-muted">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block">
        <AppSidebar portal={portal} nav={nav} badge={badge} user={user} />
      </aside>
      <AppTopbar portal={portal} nav={nav} badge={badge} user={user} />
      <main className="pb-24 lg:pb-10 lg:pl-60">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </main>
      <AppBottomNav nav={nav} />
    </div>
  );
}
