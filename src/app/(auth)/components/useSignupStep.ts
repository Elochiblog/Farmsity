'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSignupDraftHydrated } from '@/lib/auth/useSignupDraft';

/**
 * Step guard for a sign-up wizard. Steps live in the URL (?step=…) so the browser back button and
 * refresh work; landing on a step without the earlier answers sends the user to `startUrl`.
 */
export function useSignupStep(earlierStepsDone: boolean, startUrl: string) {
  const router = useRouter();
  const hydrated = useSignupDraftHydrated();

  useEffect(() => {
    if (hydrated && !earlierStepsDone) router.replace(startUrl);
  }, [hydrated, earlierStepsDone, startUrl, router]);

  return {
    /** False until saved answers are loaded (and while redirecting) — render a skeleton */
    ready: hydrated && earlierStepsDone,
    go: (url: string) => router.push(url),
  };
}
