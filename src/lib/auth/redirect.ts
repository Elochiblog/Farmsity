import type { Role } from '@/types/auth.types';

const PORTALS: Role[] = ['buyer', 'farmer', 'admin'];

/**
 * Only same-site paths: "/buyer/orders" ok; "//evil.com", "/\\evil.com", "https://…" rejected.
 * Prevents open redirects through ?next=.
 */
export function safeNextPath(next: unknown, fallback = '/buyer') {
  if (typeof next !== 'string') return fallback;
  if (!/^\/(?![/\\])/.test(next) || /[\r\n]/.test(next)) return fallback;
  return next;
}

/** Portal role implied by a path ("/farmer/orders" → "farmer"). Defaults to buyer. */
export function roleForPath(path: string): Role {
  const seg = path.split('/')[1] as Role;
  return PORTALS.includes(seg) ? seg : 'buyer';
}

/**
 * Where to go after signing in: back to `next` when it's in the user's own portal, otherwise
 * their portal's home (a farmer who followed a /buyer link lands on /farmer).
 */
export function landingPath(role: Role, next: string) {
  const path = safeNextPath(next, `/${role}`);
  return path.split(/[/?#]/)[1] === role ? path : `/${role}`;
}
