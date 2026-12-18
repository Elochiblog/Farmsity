'use client';

import { useState } from 'react';
import { LogOut } from 'lucide-react';
import AppLogoutDialog from '@/components/AppLogoutDialog';
import { cn } from '@/lib/utils';

/** Full-width "Log out" row (dashboard sidebar, settings cards). Asks for confirmation first. */
export default function AppLogoutButton({ className }: { className?: string }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={cn(
          'b2-m flex w-full cursor-pointer items-center gap-3 rounded-btn-radius px-3 py-2.5 text-white/70 transition-colors outline-none hover:bg-error/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40',
          className,
        )}
      >
        <LogOut className="size-[18px]" aria-hidden />
        Log out
      </button>
      <AppLogoutDialog open={confirming} onOpenChange={setConfirming} />
    </>
  );
}
