'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useToast } from '@/components/ToastProvider';

/**
 * One-shot toasts for arrivals on /sign-in:
 *   ?loggedOut=1 → "Logged out" (then strips the flag so a refresh doesn't repeat it)
 *   ?next=…      → "Sign in to continue" (sent here by route protection)
 */
export default function SignInNotices() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { showSuccess, showInfo } = useToast();
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current) return; // StrictMode runs effects twice in dev
    shown.current = true;
    if (params.get('loggedOut')) {
      showSuccess('Logged out successfully', 'See you next time!');
      const rest = new URLSearchParams(params);
      rest.delete('loggedOut');
      router.replace(rest.size ? `${pathname}?${rest}` : pathname, { scroll: false });
    } else if (params.get('next')) {
      showInfo('Please sign in to continue', 'Your session has ended or you logged out.');
    }
  }, [params, pathname, router, showInfo, showSuccess]);

  return null;
}
