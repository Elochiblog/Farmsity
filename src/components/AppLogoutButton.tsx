'use client';

import { Loader2, LogOut } from 'lucide-react';
import { useSignOut } from '@/lib/auth/useSignOut';
import { cn } from '@/lib/utils';

/** Full-width "Log out" row — bottom of the dashboard sidebar (dark background). */
export default function AppLogoutButton({ className }: { className?: string }) {
  const { signOut, pending } = useSignOut();
  return (
    <button
      type="button"
      onClick={signOut}
      disabled={pending}
      className={cn(
        'b2-m flex w-full cursor-pointer items-center gap-3 rounded-btn-radius px-3 py-2.5 text-white/70 transition-colors outline-none hover:bg-error/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40 disabled:cursor-wait disabled:opacity-60',
        className,
      )}
    >
      {pending ? (
        <Loader2 className="size-[18px] animate-spin" aria-hidden />
      ) : (
        <LogOut className="size-[18px]" aria-hidden />
      )}
      {pending ? 'Logging out…' : 'Log out'}
    </button>
  );
}
