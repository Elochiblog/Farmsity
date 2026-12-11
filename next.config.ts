import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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
    ];
  },
};

export default nextConfig;
