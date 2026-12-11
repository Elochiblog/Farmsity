'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Menu } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppLogo from '@/components/AppLogo';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { publicNav } from '@/lib/config/nav.config';
import { cn } from '@/lib/utils';

/** Public website header: logo, links, Sign in / Get started. Collapses to a slide-out menu below lg. */
export default function AppHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  /** Exact match, or a child route (e.g. /farmers/[slug] keeps "Our Farmers" active). */
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <AppLogo className="h-7 lg:h-8" />
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {publicNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={cn(
                'b2-m relative inline-grid py-1 transition-colors',
                isActive(l.href)
                  ? 'font-bold text-primary'
                  : 'text-text after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100',
              )}
            >
              <span className="col-start-1 row-start-1">{l.title}</span>
              {/* Invisible bold copy reserves the bold width, so going bold doesn't shift neighbours */}
              <span aria-hidden className="invisible col-start-1 row-start-1 h-0 font-bold">
                {l.title}
              </span>
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <AppButton
            variant="ghost"
            href="/sign-in"
            className="text-primary hover:bg-primary-light"
          >
            Sign in
          </AppButton>
          <AppButton href="/get-started" endIcon={<ArrowRight />} className="px-5">
            Get started
          </AppButton>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <AppButton variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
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
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={cn(
                    'b1-m rounded-btn-radius px-3 py-3 transition-colors',
                    isActive(l.href) ? 'bg-primary-light font-bold text-primary' : 'hover:bg-muted',
                  )}
                >
                  {l.title}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-4">
              <AppButton variant="outline" size="lg" href="/sign-in">
                Sign in
              </AppButton>
              <AppButton size="lg" href="/get-started" endIcon={<ArrowRight />}>
                Get started
              </AppButton>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
