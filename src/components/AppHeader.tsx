'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppLogo from '@/components/AppLogo';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { publicNav } from '@/lib/config/nav.config';

/** Public website header: logo, links, Sign In / Get Started. Collapses to a slide-out menu on phones. */
export default function AppHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <AppLogo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {publicNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="b2-m text-ts transition-colors hover:text-primary"
            >
              {l.title}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <AppButton variant="outline" size="sm" href="/sign-in">
            Sign In
          </AppButton>
          <AppButton size="sm" href="/get-started">
            Get Started
          </AppButton>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <AppButton variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu />
            </AppButton>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] max-w-sm">
            <SheetHeader>
              <SheetTitle asChild>
                <div>
                  <AppLogo href={null} />
                </div>
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
              {publicNav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="b1-m rounded-btn-radius px-3 py-3 hover:bg-muted"
                >
                  {l.title}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-4">
              <AppButton variant="outline" size="lg" href="/sign-in">
                Sign In
              </AppButton>
              <AppButton size="lg" href="/get-started">
                Get Started
              </AppButton>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
