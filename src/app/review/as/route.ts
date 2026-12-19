import type { NextRequest } from 'next/server';
import { safeNextPath } from '@/lib/auth/redirect';
import { REVIEW, REVIEW_ACCOUNT_COOKIE } from '@/lib/review/review.config';

/** Review copy only: /review/as?account=business&to=/buyer/billing → that page as that buyer. */
export function GET(request: NextRequest) {
  if (!REVIEW) return new Response('Not found', { status: 404 });
  const { searchParams } = request.nextUrl;
  const account = searchParams.get('account') === 'business' ? 'business' : 'household';
  return new Response(null, {
    status: 307,
    headers: {
      Location: encodeURI(safeNextPath(searchParams.get('to'))),
      'Set-Cookie': `${REVIEW_ACCOUNT_COOKIE}=${account}; Path=/; SameSite=Lax`,
      'Cache-Control': 'no-store',
    },
  });
}
