'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, ShoppingBasket, X } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppLogo from '@/components/AppLogo';
import AppUserMenu, { type AppUserMenuProps } from '@/components/AppUserMenu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useBasketItems } from '@/lib/basket/useBasketItems';
import { cn } from '@/lib/utils';
import type { Role } from '@/types/auth.types';
import AppSidebar, { type AppSidebarProps } from './AppSidebar';
import BuyerSearch from './BuyerSearch';

/** Buyer-only basket shortcut with a live item count. */
function BasketButton() {
  const { hydrated, items } = useBasketItems();
  const count = hydrated ? items.length : 0;
  return (
    <Link
      href="/buyer/basket"
      aria-label={count ? `Basket, ${count} ${count === 1 ? 'item' : 'items'}` : 'Basket'}
      className="relative flex size-10 items-center justify-center rounded-full text-text transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-primary/30"
    >
      <ShoppingBasket className="size-5" aria-hidden />
      {count > 0 && (
        <span className="num absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-white ring-2 ring-white">
          {count}
        </span>
      )}
    </Link>
  );
}

/**
 * Dashboard top bar (DashboardShell makes it sticky and picks the sizes it shows on).
 * Below `lg`: menu (opens the sidebar drawer) + logo. Buyers: produce search + basket.
 * Always: the avatar menu.
 */
export default function AppTopbar({
  portal,
  sidebar,
  userMenu,
  wide = false,
}: {
  portal: Role;
  sidebar: Omit<AppSidebarProps, 'onNavigate'>;
  userMenu: AppUserMenuProps;
  /** Match DashboardShell's wide content column */
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  // Browse has its own search box — don't show two.
  const buyer = portal === 'buyer';
  const showSearch = buyer && pathname !== '/buyer/browse';
  return (
    <header className="border-b bg-white/90 backdrop-blur print:hidden">
      <div
        className={cn(
          'mx-auto flex h-16 w-full items-center gap-2 px-4 sm:px-6 lg:px-8 xl:px-10',
          wide ? 'max-w-[90rem]' : 'max-w-7xl',
        )}
      >
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <AppButton
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className="-ml-2 lg:hidden"
            >
              <Menu />
            </AppButton>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-0 p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <AppSidebar {...sidebar} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <AppLogo href={null} className="lg:hidden" />

        {showSearch && (
          <BuyerSearch
            placeholder="Search tomatoes, efo, yam or a farmer"
            className="ml-4 hidden max-w-lg flex-1 md:block lg:ml-0"
          />
        )}

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {showSearch && (
            <AppButton
              variant="ghost"
              size="icon"
              aria-label={searchOpen ? 'Close search' : 'Search produce and farmers'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
              className="md:hidden"
            >
              {searchOpen ? <X /> : <Search />}
            </AppButton>
          )}
          {buyer && <BasketButton />}
          <AppUserMenu {...userMenu} />
        </div>
      </div>
      {showSearch && searchOpen && (
        <div className="border-t px-4 py-3 md:hidden">
          <BuyerSearch autoFocus onDone={() => setSearchOpen(false)} />
        </div>
      )}
    </header>
  );
}
