import type { LucideIcon } from "lucide-react";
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
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Only shown to buyer accounts with accountType === "vendor" */
  vendorOnly?: boolean;
  /** Show in the mobile bottom tab bar (max 5) */
  mobileTab?: boolean;
}

export const marketingNav = [
  { title: "How It Works", href: "/how-it-works" },
  { title: "Our Farmers", href: "/farmers" },
  { title: "About", href: "/about" },
] as const;

/** ONE buyer app — vendor tools appear for vendor accounts only. */
export const buyerNav: NavItem[] = [
  { title: "Home", href: "/buyer", icon: LayoutGrid, mobileTab: true },
  { title: "Browse", href: "/buyer/browse", icon: Search, mobileTab: true },
  { title: "Planner", href: "/buyer/planner", icon: Sparkles, mobileTab: true },
  { title: "Basket", href: "/buyer/basket", icon: ShoppingBasket, mobileTab: true },
  { title: "Orders", href: "/buyer/orders", icon: Package, mobileTab: true },
  { title: "Bulk Order", href: "/buyer/bulk-order", icon: ShoppingCart, vendorOnly: true },
  { title: "Standing Orders", href: "/buyer/standing-orders", icon: RefreshCw, vendorOnly: true },
  { title: "Billing", href: "/buyer/billing", icon: Receipt, vendorOnly: true },
  { title: "Profile", href: "/buyer/profile", icon: User },
];

export const farmerNav: NavItem[] = [
  { title: "Dashboard", href: "/farmer", icon: LayoutGrid, mobileTab: true },
  { title: "My Orders", href: "/farmer/orders", icon: Package, mobileTab: true },
  { title: "Earnings", href: "/farmer/earnings", icon: TrendingUp, mobileTab: true },
  { title: "Inventory", href: "/farmer/inventory", icon: ToggleLeft, mobileTab: true },
  { title: "Profile", href: "/farmer/profile", icon: User, mobileTab: true },
];

export const adminNav: NavItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutGrid, mobileTab: true },
  { title: "Farmer Onboarding", href: "/admin/farmers", icon: Users, mobileTab: true },
  { title: "Order Management", href: "/admin/orders", icon: Package, mobileTab: true },
  { title: "Quality Flags", href: "/admin/quality-flags", icon: Flag, mobileTab: true },
  { title: "Catalogue", href: "/admin/catalogue", icon: Leaf },
  { title: "Payouts", href: "/admin/payouts", icon: Wallet },
  { title: "Users", href: "/admin/users", icon: User },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];
