/** Global brand + site configuration. Change the brand in one place. */
export const siteConfig = {
  name: 'Farmsity',
  tagline: 'Farm to Doorstep. Freshness You Can Trust.',
  description:
    'Farmsity connects households and food businesses directly to verified Nigerian farmers — fresh, traceable produce delivered to your door. Starting in Lagos.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  orderIdPrefix: 'FMS',
  verifiedLabel: 'Farmsity Verified',
  launchCity: 'Lagos',
  support: {
    email: 'hello@farmsity.com',
    whatsapp: '+234 800 000 0000',
  },
} as const;
