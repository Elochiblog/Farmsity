import { NextResponse, type NextRequest } from 'next/server';
import { ROLE_COOKIE, SESSION_COOKIE } from '@/lib/constants';

/**
 * Route protection (Next.js 16 "proxy", formerly middleware). Runs on the server before a
 * dashboard page renders:
 *   no session cookie        → /sign-in?next=<requested path>
 *   wrong portal for role    → that role's own portal (/buyer, /farmer, /admin)
 * Business-only buyer routes are additionally guarded in app/(protected)/buyer/(business)/layout.tsx.
 *
 * ON by default. Set AUTH_ENFORCED=false (e.g. for design reviews) to open every dashboard.
 * This only checks that the cookies exist — once real auth lands, also verify the session token
 * (signature/expiry) here or in getSession().
 */
const PORTALS = ['buyer', 'farmer', 'admin'];

export function proxy(request: NextRequest) {
  if (process.env.AUTH_ENFORCED === 'false') return NextResponse.next();

  const session = request.cookies.get(SESSION_COOKIE)?.value;
  const role = request.cookies.get(ROLE_COOKIE)?.value;
  const { pathname, search } = request.nextUrl;
  const portal = pathname.split('/')[1];

  if (!session) {
    const url = new URL('/sign-in', request.url);
    url.searchParams.set('next', pathname + search);
    return NextResponse.redirect(url);
  }
  if (role && PORTALS.includes(role) && role !== portal) {
    return NextResponse.redirect(new URL(`/${role}`, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/buyer/:path*', '/farmer/:path*', '/admin/:path*'],
};
