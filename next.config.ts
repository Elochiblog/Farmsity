import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Next 16 requires an allowlist. 90 is used for large photos (hero) so they stay crisp.
    qualities: [75, 90],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
