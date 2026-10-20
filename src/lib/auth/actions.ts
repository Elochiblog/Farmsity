'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { ACCOUNT_TYPE_COOKIE, ROLE_COOKIE, SESSION_COOKIE } from '@/lib/constants';
import type { AccountType } from '@/types/auth.types';
import { roleForPath, safeNextPath } from './redirect';

const COOKIE_OPTS = {
  path: '/',
  sameSite: 'lax' as const,
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  maxAge: 60 * 60 * 24 * 30, // 30 days
};

/**
 * DEMO sign-in, called after the OTP step: creates a session for the portal in `next`.
 * `accountType` comes from buyer sign-up (household / business).
 * TODO(Phase 2): verify the OTP with the auth provider and use the session it returns.
 */
export async function startDemoSession(next: string, accountType?: AccountType) {
  const path = safeNextPath(next);
  const role = roleForPath(path);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, crypto.randomUUID(), COOKIE_OPTS);
  jar.set(ROLE_COOKIE, role, COOKIE_OPTS);
  if (role === 'buyer' && (accountType === 'household' || accountType === 'business')) {
    jar.set(ACCOUNT_TYPE_COOKIE, accountType, { path: '/', sameSite: 'lax' });
  }
  return { redirectTo: path };
}

/** Ends the session: clears auth cookies, then sends the user to sign-in. */
export async function logout() {
  const jar = await cookies();
  for (const name of [SESSION_COOKIE, ROLE_COOKIE, ACCOUNT_TYPE_COOKIE]) jar.delete(name);
  // TODO(Phase 2): also revoke the session with the auth provider.
  revalidatePath('/', 'layout');
  redirect('/sign-in?loggedOut=1');
}
