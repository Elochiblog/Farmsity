import { NextResponse, type NextRequest } from 'next/server';
import {
  CLIENT_IP_HEADER,
  PATH_HEADER,
  PROXY_SECRET_HEADER,
  ROLE_COOKIE,
  SESSION_COOKIE,
} from '@/lib/constants';
import { REVIEW } from '@/lib/review/review.config';

/**
 * Route protection (Next.js 16 "proxy", formerly middleware). Runs before a dashboard page renders:
 *   no session cookie        → /sign-in?next=<requested path>
 *   wrong portal for role    → that role's own portal (/buyer, /farmer, /admin)
 * Both cookies are set by the API at sign-in. This is the fast first check; getSession() then asks
 * the API whether the session is still valid (expired / revoked sessions go to sign-in too).
 * Business-only buyer routes are additionally guarded in app/(protected)/buyer/(business)/layout.tsx.
 *
 * ON by default. The review copy, or AUTH_ENFORCED=false, opens every dashboard.
 *
 * It also stamps /api requests (forwarded to farmsity-api by next.config.ts) with the visitor's IP.
 */
const PORTALS = ['buyer', 'farmer', 'admin'];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith('/api/')) return forwardToApi(request);

  // Lets getSession() send an expired session back here after sign-in
  const forward = new Headers(request.headers);
  forward.set(PATH_HEADER, pathname + search);
  const next = () => NextResponse.next({ request: { headers: forward } });

  if (REVIEW || process.env.AUTH_ENFORCED === 'false') return next();

  const session = request.cookies.get(SESSION_COOKIE)?.value;
  const role = request.cookies.get(ROLE_COOKIE)?.value;
  const portal = pathname.split('/')[1];

  if (!session) {
    const url = new URL('/sign-in', request.url);
    url.searchParams.set('next', pathname + search);
    return NextResponse.redirect(url);
  }
  if (role && PORTALS.includes(role) && role !== portal) {
    return NextResponse.redirect(new URL(`/${role}`, request.url));
  }
  return next();
}

/**
 * Every /api request reaches farmsity-api from this site's server, so on its own the API would see
 * one IP for all visitors, and its per-IP sign-in limits would lock everyone out together. Send the
 * visitor's IP with PROXY_SECRET (the same value is set on the API, which only trusts the IP when
 * the secret matches). Headers a visitor sent with these names are always dropped first.
 */
function forwardToApi(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.delete(CLIENT_IP_HEADER);
  headers.delete(PROXY_SECRET_HEADER);
  const secret = process.env.PROXY_SECRET;
  // Set by the host and not by the visitor: Cloudflare (cf-connecting-ip) or Vercel (x-real-ip)
  const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-real-ip');
  if (secret && ip) {
    headers.set(CLIENT_IP_HEADER, ip);
    headers.set(PROXY_SECRET_HEADER, secret);
  }
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/buyer/:path*', '/farmer/:path*', '/admin/:path*', '/api/:path*'],
};
