'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ToastProvider';
import { startDemoSession } from '@/lib/auth/actions';
import { applyAccount, findAccount } from '@/lib/auth/demoAccounts';
import { roleForPath } from '@/lib/auth/redirect';

/**
 * Last step of every sign-in (password, SMS code, password reset): start the session, load the account
 * and go to its portal. A known number always lands in its own portal (admin links are left alone).
 * TODO(Phase 2): the API returns the session + account; this becomes "store session → redirect".
 */
export function useFinishSignIn() {
  const router = useRouter();
  const { showSuccess } = useToast();

  return async (
    phone: string | undefined,
    next: string,
    toast?: { title: string; description?: string },
  ) => {
    const account = findAccount(phone);
    const role = roleForPath(next);
    const target = account && role !== 'admin' && role !== account.path ? `/${account.path}` : next;
    const { redirectTo } = await startDemoSession(
      target,
      account?.path === 'farmer' ? undefined : (account?.accountType ?? 'household'),
    );
    if (account) applyAccount(account);
    const name = account?.profile.firstName;
    showSuccess(
      toast?.title ?? 'Welcome back',
      toast?.description ?? (name ? `Signed in as ${name}.` : "You're signed in."),
    );
    router.replace(redirectTo);
  };
}
