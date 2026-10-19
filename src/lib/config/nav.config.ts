import type { LucideIcon } from 'lucide-react';
import type { Role } from '@/types/auth.types';
import {
  Flag,
  LayoutGrid,
  Leaf,
  Package,
  Receipt,
  RefreshCw,
  Search,
  Settings,
  ShoppingBasket,
  ShoppingCart,
  Sparkles,
  ToggleLeft,
  TrendingUp,
  User,
  Users,
  Wallet,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Only shown to buyer accounts with accountType === "vendor" */
  vendorOnly?: boolean;
  /** Only listed while running `pnpm dev` */
  devOnly?: boolean;
  /** Show in the mobile bottom tab bar (max 5) */
  mobileTab?: boolean;
  /** Short label for the bottom tab bar when `title` is too long for ~75px */
  tabLabel?: string;
}

export const publicNav = [
  { title: 'How It Works', href: '/how-it-works' },
  { title: 'Our Farmers', href: '/farmers' },
  { title: 'About', href: '/about' },
] as const;

/** ONE buyer app — vendor tools appear for vendor accounts only. */
export const buyerNav: NavItem[] = [
  { title: 'Home', href: '/buyer', icon: LayoutGrid, mobileTab: true },
  { title: 'Browse', href: '/buyer/browse', icon: Search, mobileTab: true },
  { title: 'Planner', href: '/buyer/planner', icon: Sparkles, mobileTab: true },
  { title: 'Basket', href: '/buyer/basket', icon: ShoppingBasket, mobileTab: true },
  { title: 'Orders', href: '/buyer/orders', icon: Package, mobileTab: true },
  { title: 'Bulk Order', href: '/buyer/bulk-order', icon: ShoppingCart, vendorOnly: true },
  { title: 'Standing Orders', href: '/buyer/standing-orders', icon: RefreshCw, vendorOnly: true },
  { title: 'Billing', href: '/buyer/billing', icon: Receipt, vendorOnly: true },
  { title: 'Profile', href: '/buyer/profile', icon: User },
];

export const farmerNav: NavItem[] = [
  { title: 'Dashboard', href: '/farmer', icon: LayoutGrid, mobileTab: true },
  { title: 'My Orders', href: '/farmer/orders', icon: Package, mobileTab: true },
  { title: 'Earnings', href: '/farmer/earnings', icon: TrendingUp, mobileTab: true },
  { title: 'Inventory', href: '/farmer/inventory', icon: ToggleLeft, mobileTab: true },
  { title: 'Profile', href: '/farmer/profile', icon: User, mobileTab: true },
];

export const adminNav: NavItem[] = [
  { title: 'Dashboard', href: '/admin', icon: LayoutGrid, mobileTab: true },
  {
    title: 'Farmer Onboarding',
    href: '/admin/farmers',
    icon: Users,
    mobileTab: true,
    tabLabel: 'Farmers',
  },
  {
    title: 'Order Management',
    href: '/admin/orders',
    icon: Package,
    mobileTab: true,
    tabLabel: 'Orders',
  },
  {
    title: 'Quality Flags',
    href: '/admin/quality-flags',
    icon: Flag,
    mobileTab: true,
    tabLabel: 'Flags',
  },
  { title: 'Catalogue', href: '/admin/catalogue', icon: Leaf },
  { title: 'Payouts', href: '/admin/payouts', icon: Wallet },
  { title: 'Users', href: '/admin/users', icon: User },
  { title: 'Settings', href: '/admin/settings', icon: Settings },
];

/** Links in the top-bar avatar menu (Log out is appended by AppUserMenu). */
export const accountMenu: Record<Role, NavItem[]> = {
  buyer: [
    { title: 'My Profile', href: '/buyer/profile', icon: User },
    { title: 'My Orders', href: '/buyer/orders', icon: Package },
  ],
  farmer: [
    { title: 'My Profile', href: '/farmer/profile', icon: User },
    { title: 'Earnings', href: '/farmer/earnings', icon: Wallet },
  ],
  admin: [{ title: 'Settings', href: '/admin/settings', icon: Settings }],
};

const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  buyer: buyerNav,
  farmer: farmerNav,
  admin: adminNav,
};

/** Nav for a portal; vendor-only items are included only when showVendorTools is true. */
export function getNav(portal: Role, showVendorTools = false) {
  const isDev = process.env.NODE_ENV !== 'production';
  return NAV_BY_ROLE[portal].filter(
    (item) => (!item.vendorOnly || showVendorTools) && (!item.devOnly || isDev),
  );
}

/** "/buyer" only matches exactly; deeper links also match their sub-paths. */
export function isNavActive(pathname: string, href: string) {
  const isRoot = href.split('/').length === 2;
  return isRoot ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}
