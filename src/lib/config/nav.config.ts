import type { LucideIcon } from 'lucide-react';
import type { Role } from '@/types/auth.types';
import {
  ChartColumn,
  CircleUser,
  Flag,
  House,
  ListChecks,
  Package,
  Receipt,
  ReceiptText,
  RefreshCw,
  Settings,
  ShoppingBasket,
  ShoppingCart,
  Store,
  Sprout,
  Sun,
  Truck,
  User,
  Users,
  Wallet,
  WalletCards,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Second line in menus that show one (e.g. the avatar menu) */
  description?: string;
  /** Only shown to buyer accounts with accountType === "business" */
  businessOnly?: boolean;
  /** Only shown to household buyer accounts */
  householdOnly?: boolean;
  /** Only listed while running `pnpm dev` */
  devOnly?: boolean;
  /** Show in the mobile bottom tab bar (max 5) */
  mobileTab?: boolean;
  /** Short label for the bottom tab bar when `title` is too long for ~75px */
  tabLabel?: string;
}

/** Public website header. Shop produce and Sign in come back at launch. */
export const publicNav = [
  { title: 'How it works', href: '/how-it-works' },
  { title: 'The farms', href: '/farmers' },
  { title: 'About', href: '/about' },
] as const;

/**
 * ONE buyer app — business tools appear for business accounts only.
 * Desktop: the sidebar, plus search, basket and avatar in the top bar. Phones: the bottom tabs.
 */
export const buyerNav: NavItem[] = [
  { title: 'Home', href: '/buyer', icon: House, mobileTab: true },
  { title: 'Shop', href: '/buyer/browse', icon: Store, mobileTab: true },
  { title: 'Basket', href: '/buyer/basket', icon: ShoppingBasket, mobileTab: true },
  { title: 'Orders', href: '/buyer/orders', icon: Package, mobileTab: true },
  {
    title: 'Standing orders',
    href: '/buyer/standing-orders',
    icon: RefreshCw,
    businessOnly: true,
  },
  {
    title: 'Account',
    href: '/buyer/profile',
    icon: CircleUser,
    mobileTab: true,
  },
];

export const farmerNav: NavItem[] = [
  { title: 'Today', href: '/farmer', icon: Sun, mobileTab: true },
  { title: 'Orders', href: '/farmer/orders', icon: Package, mobileTab: true },
  {
    title: 'My produce',
    href: '/farmer/produce',
    icon: Sprout,
    mobileTab: true,
    tabLabel: 'Produce',
  },
  { title: 'Payouts', href: '/farmer/payouts', icon: WalletCards, mobileTab: true },
  {
    title: 'Settings',
    href: '/farmer/settings',
    icon: Settings,
    mobileTab: true,
    tabLabel: 'Account',
  },
];

/** Ops console. Catalogue and Users are linked from Settings. */
export const adminNav: NavItem[] = [
  { title: 'Operations', href: '/admin', icon: ChartColumn, mobileTab: true },
  { title: 'Orders', href: '/admin/orders', icon: Package, mobileTab: true },
  {
    title: 'Farmer verification',
    href: '/admin/farmers',
    icon: Users,
    mobileTab: true,
    tabLabel: 'Farmers',
  },
  {
    title: 'Quality flags',
    href: '/admin/quality-flags',
    icon: Flag,
    mobileTab: true,
    tabLabel: 'Flags',
  },
  // In the bottom bar while it is our only live data (Settings is in the avatar menu)
  { title: 'Waitlist', href: '/admin/waitlist', icon: ListChecks, mobileTab: true },
  { title: 'Deliveries', href: '/admin/deliveries', icon: Truck },
  { title: 'Payouts', href: '/admin/payouts', icon: WalletCards },
  { title: 'Fees & pricing', href: '/admin/pricing', icon: ReceiptText },
  { title: 'Settings', href: '/admin/settings', icon: Settings },
];

/** Links in the top-bar avatar menu (Log out is appended by AppUserMenu). */
export const accountMenu: Record<Role, NavItem[]> = {
  buyer: [
    {
      title: 'My Profile',
      href: '/buyer/profile',
      icon: User,
      description: 'Details, addresses & settings',
    },
    {
      title: 'My Orders',
      href: '/buyer/orders',
      icon: Package,
      description: 'Track and review deliveries',
    },
    {
      title: 'Bulk order',
      href: '/buyer/bulk-order',
      icon: ShoppingCart,
      description: 'Order for a specific date',
      businessOnly: true,
    },
    {
      title: 'Billing',
      href: '/buyer/billing',
      icon: Receipt,
      description: 'Invoices, VAT and your plan',
      businessOnly: true,
    },
  ],
  farmer: [
    {
      title: 'Settings',
      href: '/farmer/settings',
      icon: Settings,
      description: 'Farm details, payout account & alerts',
    },
    {
      title: 'Payouts',
      href: '/farmer/payouts',
      icon: Wallet,
      description: 'What you are paid and when',
    },
  ],
  admin: [
    {
      title: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      description: 'Platform configuration',
    },
  ],
};

const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  buyer: buyerNav,
  farmer: farmerNav,
  admin: adminNav,
};

/** Drops business-only items for households, household-only items for businesses (buyers). */
export function forAccount(items: NavItem[], business: boolean) {
  const isDev = process.env.NODE_ENV !== 'production';
  return items.filter(
    (item) =>
      (!item.businessOnly || business) &&
      (!item.householdOnly || !business) &&
      (!item.devOnly || isDev),
  );
}

/** Nav for a portal; business-only items are included only when showBusinessTools is true. */
export function getNav(portal: Role, showBusinessTools = false) {
  return forAccount(NAV_BY_ROLE[portal], portal === 'buyer' && showBusinessTools);
}

/** "/buyer" only matches exactly; deeper links also match their sub-paths. */
export function isNavActive(pathname: string, href: string) {
  const isRoot = href.split('/').length === 2;
  return isRoot ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}
