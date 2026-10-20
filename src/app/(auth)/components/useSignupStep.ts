'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSignupDraftHydrated, type SignupPath } from '@/lib/auth/useSignupDraft';

/**
 * Step routing for a sign-up wizard. The step lives in the URL (?step=2) so the browser back button
 * and refresh work; landing on a later step without the earlier answers sends the user to step 1.
 */
export function useSignupStep(
  path: SignupPath,
  earlierStepsDone: boolean,
  /** Extra params kept on every step, e.g. { type: 'business' } */
  keep: Record<string, string> = {},
) {
  const router = useRouter();
  const hydrated = useSignupDraftHydrated();

  const urlFor = (step: number) => {
    const params = new URLSearchParams(keep);
    if (step > 1) params.set('step', String(step));
    const qs = params.toString();
    return qs ? `/sign-up/${path}?${qs}` : `/sign-up/${path}`;
  };
  const firstStep = urlFor(1);

  useEffect(() => {
    if (hydrated && !earlierStepsDone) router.replace(firstStep);
  }, [hydrated, earlierStepsDone, firstStep, router]);

  return {
    /** False until saved answers are loaded (and while redirecting) — render a skeleton */
    ready: hydrated && earlierStepsDone,
    go: (step: number) => router.push(urlFor(step)),
  };
}
