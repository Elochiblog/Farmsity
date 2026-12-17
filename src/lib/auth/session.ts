import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { PATH_HEADER, SESSION_COOKIE } from '@/lib/constants';
import type { Role, SessionUser } from '@/types/auth.types';
import { API_ORIGIN } from './apiOrigin';

/**
 * The signed-in user, from the API (GET /v1/auth/me with this request's session cookie), or null
 * when signed out / the session expired or was revoked. Cached for the request, so every layout
 * and page can call it.
 */
export const getOptionalSession = cache(async (): Promise<SessionUser | null> => {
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
 * With AUTH_ENFORCED=false (design reviews) a signed-out visitor sees a demo user instead.
 */
export async function getSession(): Promise<SessionUser> {
  const user = await getOptionalSession();
  if (user) return user;
  const path = (await headers()).get(PATH_HEADER) ?? '/buyer';
  if (process.env.AUTH_ENFORCED === 'false') return demoUser(path);
  redirect(`/sign-in?next=${encodeURIComponent(path)}`);
}

export function isBusiness(user: SessionUser) {
  return user.role === 'buyer' && user.accountType === 'business';
}

/** Design-review stand-ins (AUTH_ENFORCED=false and nobody signed in): one per portal. */
function demoUser(path: string): SessionUser {
  const portal = path.split('/')[1] as Role;
  const base = { emailVerified: true, hasPassword: true, memberSince: '2024-01-15' };
  if (portal === 'farmer') {
    return {
      ...base,
      id: 'f_1',
      name: 'Mama Toyin Adeyemi',
      firstName: 'Mama Toyin',
      lastName: 'Adeyemi',
      email: 'toyin-adeyemi@farmsity.test',
      phone: '+2348010000001',
      role: 'farmer',
      location: 'Abeokuta, Ogun State',
      verified: true,
    };
  }
  if (portal === 'admin') {
    return {
      ...base,
      id: 'a_1',
      name: 'Farmsity Ops',
      firstName: 'Farmsity',
      lastName: 'Ops',
      email: 'ops@farmsity.com',
      phone: '+2348010000002',
      role: 'admin',
    };
  }
  return {
    ...base,
    id: 'c_1',
    name: 'Adaeze Okonkwo',
    firstName: 'Adaeze',
    lastName: 'Okonkwo',
    email: 'adaeze@email.com',
    phone: '+2348012345678',
    role: 'buyer',
    accountType: 'household',
    location: 'Lekki Phase 1',
  };
}
