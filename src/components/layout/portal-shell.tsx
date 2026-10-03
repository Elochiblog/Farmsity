"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogOut, Menu } from "lucide-react";
import { adminNav, buyerNav, farmerNav, type NavItem } from "@/config/nav";
import { Logo } from "@/components/brand/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface PortalShellProps {
  portal: "buyer" | "farmer" | "admin";
  /** Show vendor-only nav items (buyer portal, vendor accounts) */
  showVendorTools?: boolean;
  badge?: string;
  user: { name: string; subtitle?: string };
  children: React.ReactNode;
}

function isActive(pathname: string, href: string) {
  const root = href.split("/").length === 2; // "/buyer", "/farmer", "/admin"
  return root ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({
  nav,
  pathname,
  onNavigate,
}: {
  nav: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "b2-m flex items-center gap-3 rounded-btn-radius px-3 py-2.5 transition-colors",
              active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
            )}
          >
            <item.icon className={cn("size-[18px]", active && "text-white")} aria-hidden />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBody({
  portal,
  nav,
  badge,
  user,
  pathname,
  onNavigate,
}: Pick<PortalShellProps, "portal" | "badge" | "user"> & {
  nav: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col text-white/80",
        portal === "farmer" ? "bg-forest" : "bg-soil",
      )}
    >
      <div className="space-y-3 px-5 pt-6 pb-5">
        <Logo tone="white" href={null} />
        {badge && (
          <span className="f2-b inline-flex rounded-md bg-primary/30 px-2.5 py-1 tracking-wider text-white uppercase">
            {badge}
          </span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-3">
        <NavLinks nav={nav} pathname={pathname} onNavigate={onNavigate} />
      </div>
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
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Sign out"
          className="text-white/70 hover:bg-white/10 hover:text-white"
          asChild
        >
          <Link href="/sign-in">
            <LogOut />
          </Link>
        </Button>
      </div>
    </div>
  );
}

/**
 * Shared shell for the buyer, farmer and admin portals.
 * Mobile-first: top bar + slide-out menu + bottom tab bar; fixed sidebar from `lg`.
 */
const NAV_BY_PORTAL: Record<PortalShellProps["portal"], NavItem[]> = {
  buyer: buyerNav,
  farmer: farmerNav,
  admin: adminNav,
};

export function PortalShell({
  portal,
  showVendorTools = false,
  badge,
  user,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  // Nav config holds icon components, so it is resolved here on the client
  // (functions can't cross the server → client boundary as props).
  const nav = NAV_BY_PORTAL[portal].filter((item) => !item.vendorOnly || showVendorTools);
  const [open, setOpen] = useState(false);
  const tabs = nav.filter((n) => n.mobileTab).slice(0, 5);

  return (
    <div className="min-h-dvh bg-muted">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block">
        <SidebarBody portal={portal} nav={nav} badge={badge} user={user} pathname={pathname} />
      </aside>

      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white/90 px-4 backdrop-blur lg:hidden">
        <Logo href={null} />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-0 p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <SidebarBody
              portal={portal}
              nav={nav}
              badge={badge}
              user={user}
              pathname={pathname}
              onNavigate={() => setOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </header>

      <main className="pb-24 lg:pb-10 lg:pl-60">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </main>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul
          className="grid"
          style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
        >
          {tabs.map((t) => {
            const active = isActive(pathname, t.href);
            return (
              <li key={t.href}>
                <Link
                  href={t.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "f2-m flex flex-col items-center gap-1 py-2.5",
                    active ? "text-primary" : "text-ts",
                  )}
                >
                  <t.icon className="size-5" aria-hidden />
                  <span className="truncate">{t.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
