/** Global brand + site configuration. Change the brand in one place. */
export const siteConfig = {
  name: 'Farmsity',
  tagline: 'Farm to Doorstep. Freshness You Can Trust.',
  description:
    'Farmsity connects households and food businesses directly to verified Nigerian farmers — fresh, traceable produce delivered to your door. Starting in Lagos.',
  /**
   * Absolute links in page metadata (social share images need them). On Vercel without
   * NEXT_PUBLIC_SITE_URL, falls back to the project's production domain (server-side only).
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),
  orderIdPrefix: 'FMS',
  verifiedLabel: 'Farmsity Verified',
  launchCity: 'Lagos',
  /** Short brand line — hero footer and site footer */
  slogan: 'From the farm. For the city.',
  support: {
    email: 'hello@farmsity.com',
    whatsapp: '+234 800 000 0000',
  },
  /**
   * Founding 100 launch offer (homepage + footer banner).
   * TODO before launch: set the real fee-free period, e.g. "3 months".
   */
  founding: { period: '[period]' },
  /** Footer social pills. TODO: add each profile URL — a null href renders as plain text. */
  social: [
    { label: 'Instagram', href: null },
    { label: 'X', href: null },
    { label: 'Facebook', href: null },
    { label: 'TikTok', href: null },
    { label: 'LinkedIn', href: null },
  ] as { label: string; href: string | null }[],
} as const;

/** wa.me link for the support WhatsApp number */
export const whatsappUrl = `https://wa.me/${siteConfig.support.whatsapp.replace(/\D/g, '')}`;
