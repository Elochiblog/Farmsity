'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppLogo from '@/components/AppLogo';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import AppSidebar, { type AppSidebarProps } from './AppSidebar';

/** Mobile/tablet top bar with a slide-out menu (hidden from `lg`). */
export default function AppTopbar(props: Omit<AppSidebarProps, 'onNavigate'>) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white/90 px-4 backdrop-blur lg:hidden">
      <AppLogo href={null} />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <AppButton variant="ghost" size="icon" aria-label="Open menu">
            <Menu />
          </AppButton>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 border-0 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <AppSidebar {...props} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}
