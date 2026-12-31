/** Global brand + site configuration. Change the brand in one place. */
export const siteConfig = {
  name: 'Farmsity',
  /** Registered company name, for legal pages */
  legalName: 'FARMSITY INTEGRATED SERVICES LIMITED',
  tagline: 'Fresh food from farms you know by name',
  description:
    'We are building Farmsity to connect Lagos kitchens to farmers in Ogun, Oyo and nearby states, starting with restaurants. Join the waitlist.',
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

/** False while support.whatsapp is still the placeholder: public pages then leave it out. */
export const hasWhatsapp = !siteConfig.support.whatsapp.includes('000 0000');

/** The Founding 100 period, or null while it's still the "[period]" placeholder. */
export const foundingPeriod = siteConfig.founding.period.startsWith('[')
  ? null
  : siteConfig.founding.period;

export type JoinAudience = 'business' | 'farmer' | 'household';

/**
 * Where every "Join…" button on the public pages goes. Until launch that's the waitlist, with the
 * audience already chosen; at launch, point these at sign-up in this one place.
 */
export const joinHref = (as?: JoinAudience) => (as ? `/waitlist?as=${as}#join` : '/waitlist#join');
