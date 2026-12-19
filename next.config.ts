import type { NextConfig } from 'next';
import { REVIEW } from './src/lib/review/review.config';

/**
 * Where farmsity-api runs (server-side only; the browser only ever talks to this site).
 * Read when the site is BUILT (the /api rewrite below is baked into the build), so on Cloudflare
 * set API_ORIGIN as a build variable too, not only as a runtime variable.
 */
const API_ORIGIN = (process.env.API_ORIGIN ?? 'http://localhost:4000').replace(/\/$/, '');

/**
 * Until launch, the public pages and sign-up send visitors to the waitlist (temporary redirects;
 * query parameters such as utm_* are kept). Remove a page from this list when its copy is approved.
 * Sign-in stays reachable for the team. Set PRELAUNCH=false when building or running locally to work
 * on the pages themselves. The review copy never redirects.
 */
const PRELAUNCH = !REVIEW && process.env.PRELAUNCH !== 'false';
const toWaitlist = (source: string, as?: string) => ({
  source,
  destination: as ? `/waitlist?as=${as}` : '/waitlist',
  permanent: false,
});
const PRELAUNCH_REDIRECTS = [
  toWaitlist('/'),
  toWaitlist('/how-it-works'),
  toWaitlist('/about'),
  toWaitlist('/farmers/:path*'),
  toWaitlist('/get-started'),
  {
    ...toWaitlist('/sign-up/buyer/:path*', 'business'),
    has: [{ type: 'query' as const, key: 'type', value: 'business' }],
  },
  toWaitlist('/sign-up/buyer/:path*', 'household'),
  toWaitlist('/sign-up/farmer/:path*', 'farmer'),
];

const nextConfig: NextConfig = {
  // Always written into the build, so a normal build drops the review code entirely
  env: { NEXT_PUBLIC_REVIEW: String(REVIEW) },
  // The browser calls /api/… on this site and Next forwards it to the API, so the API's httpOnly
  // session cookie is first-party (no CORS, no third-party cookies) and src/proxy.ts can read it.
  async rewrites() {
    if (REVIEW) return []; // the review copy never reaches an API
    return [
      // The health check sits outside /v1 (the waitlist form calls it to wake the API)
      { source: '/api/health', destination: `${API_ORIGIN}/health` },
      { source: '/api/:path*', destination: `${API_ORIGIN}/v1/:path*` },
    ];
  },
  async headers() {
    return REVIEW
      ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
      : [];
  },
  images: {
    // Next 16 requires an allowlist. 90 is used for large photos (hero) so they stay crisp.
    qualities: [75, 90],
    formats: ['image/avif', 'image/webp'],
  },
  // Farmer portal pages renamed with the redesign (old links in WhatsApp messages keep working)
  async redirects() {
    return [
      ...(PRELAUNCH ? PRELAUNCH_REDIRECTS : []),
      { source: '/farmer/earnings', destination: '/farmer/payouts', permanent: false },
      { source: '/farmer/inventory', destination: '/farmer/produce', permanent: false },
      { source: '/farmer/profile', destination: '/farmer/settings', permanent: false },
      // AI Planner dropped for now (product decision): old links land on Shop
      { source: '/buyer/planner', destination: '/buyer/browse', permanent: false },
      // SMS codes were replaced by email + password sign-in
      { source: '/verify', destination: '/sign-in', permanent: false },
    ];
  },
};

export default nextConfig;
