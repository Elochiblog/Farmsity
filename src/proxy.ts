import { NextResponse, type NextRequest } from 'next/server';

/**
 * Route protection (Next.js 16 "proxy", formerly middleware).
 * Disabled until real auth lands — set AUTH_ENFORCED=true to turn it on.
 *   /buyer/*  → role "buyer"
 *   /farmer/* → role "farmer"
 *   /admin/*  → role "admin"
 * Vendor-only buyer routes are additionally guarded in app/(protected)/buyer/(vendor)/layout.tsx.
 */
const PORTAL_ROLE: Record<string, string> = { buyer: 'buyer', farmer: 'farmer', admin: 'admin' };

export function proxy(request: NextRequest) {
  if (process.env.AUTH_ENFORCED !== 'true') return NextResponse.next();

  const session = request.cookies.get('fs-session')?.value;
  const role = request.cookies.get('fs-role')?.value;
  const portal = request.nextUrl.pathname.split('/')[1];

  if (!session) {
    const url = new URL('/sign-in', request.url);
    url.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  if (role && PORTAL_ROLE[portal] && role !== PORTAL_ROLE[portal]) {
    return NextResponse.redirect(new URL(`/${role}`, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/buyer/:path*', '/farmer/:path*', '/admin/:path*'],
};
