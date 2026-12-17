import type { NextConfig } from 'next';

/**
 * Where farmsity-api runs (server-side only; the browser only ever talks to this site).
 * Read when the site is BUILT (the /api rewrite below is baked into the build), so on Cloudflare
 * set API_ORIGIN as a build variable too, not only as a runtime variable.
 */
const API_ORIGIN = (process.env.API_ORIGIN ?? 'http://localhost:4000').replace(/\/$/, '');

const nextConfig: NextConfig = {
  // The browser calls /api/… on this site and Next forwards it to the API, so the API's httpOnly
  // session cookie is first-party (no CORS, no third-party cookies) and src/proxy.ts can read it.
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${API_ORIGIN}/v1/:path*` }];
  },
  images: {
    // Next 16 requires an allowlist. 90 is used for large photos (hero) so they stay crisp.
    qualities: [75, 90],
    formats: ['image/avif', 'image/webp'],
  },
  // Farmer portal pages renamed with the redesign (old links in WhatsApp messages keep working)
  async redirects() {
    return [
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
