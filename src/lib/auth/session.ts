import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { PATH_HEADER, SESSION_COOKIE } from '@/lib/constants';
import { REVIEW, REVIEW_ACCOUNT_COOKIE } from '@/lib/review/review.config';
import type { SessionUser } from '@/types/auth.types';
import { API_ORIGIN } from './apiOrigin';
import { demoUser } from './demoUsers';

/**
 * The signed-in user, from the API (GET /v1/auth/me with this request's session cookie), or null
 * when signed out / the session expired or was revoked. Cached for the request, so every layout
 * and page can call it.
 */
export const getOptionalSession = cache(async (): Promise<SessionUser | null> => {
  if (REVIEW) return null; // the review copy has no API
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const res = await fetch(`${API_ORIGIN}/v1/auth/me`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    cache: 'no-store',
  }).catch(() => null);
  if (res?.status === 401) return null;
  if (!res?.ok) {
    throw new Error(
      `Can't load the session: GET ${API_ORIGIN}/v1/auth/me → ${res?.status ?? 'no response'}. ` +
        'Is farmsity-api running? (API_ORIGIN in .env.local)',
    );
  }
  return (await res.json()) as SessionUser;
});

/**
 * The signed-in user for dashboard pages. Every page/layout reads the user through this one
 * function. Signed out (or a revoked session) → /sign-in, then back to this page.
 * On the review copy, or with AUTH_ENFORCED=false, a signed-out visitor sees a demo user instead.
 */
export async function getSession(): Promise<SessionUser> {
  const user = await getOptionalSession();
  if (user) return user;
  const path = (await headers()).get(PATH_HEADER) ?? '/buyer';
  if (REVIEW || process.env.AUTH_ENFORCED === 'false') {
    return demoUser(path, (await cookies()).get(REVIEW_ACCOUNT_COOKIE)?.value);
  }
  redirect(`/sign-in?next=${encodeURIComponent(path)}`);
}

export function isBusiness(user: SessionUser) {
  return user.role === 'buyer' && user.accountType === 'business';
}
