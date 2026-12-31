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
   * Founding 100 launch offer: the first 100 restaurants, then the first 50 farmers.
   * TODO before launch: set the real fee-free period, e.g. "3 months".
   */
  founding: { name: 'Founding 100', restaurants: 100, farmers: 50, period: '[period]' },
  /** Our social profiles (footers, the waitlist, About) */
  social: [
    { label: 'Instagram', href: 'https://instagram.com/farmsity' },
    { label: 'TikTok', href: 'https://tiktok.com/@farmsity' },
    { label: 'X', href: 'https://x.com/farmsity' },
    { label: 'Facebook', href: 'https://web.facebook.com/farmsity' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/farmsity' },
  ],
} as const;

export type SocialNetwork = (typeof siteConfig.social)[number]['label'];

/** wa.me link for the support WhatsApp number */
export const whatsappUrl = `https://wa.me/${siteConfig.support.whatsapp.replace(/\D/g, '')}`;

/** False while support.whatsapp is still the placeholder: public pages then leave it out. */
export const hasWhatsapp = !siteConfig.support.whatsapp.includes('000 0000');

/** The Founding 100 period, or null while it's still the "[period]" placeholder. */
export const foundingPeriod = siteConfig.founding.period.startsWith('[')
  ? null
  : siteConfig.founding.period;

const { farmers: FOUNDING_FARMERS, restaurants: FOUNDING_RESTAURANTS } = siteConfig.founding;

/** The Founding 100 offer in words, shared by the waitlist, homepage, footer and terms. */
export const foundingCopy = {
  restaurants: `The first ${FOUNDING_RESTAURANTS} restaurants`,
  farmers: `The first ${FOUNDING_FARMERS} farmers`,
  /** "the first 100 restaurants and the first 50 farmers" (restaurants always first) */
  who: `the first ${FOUNDING_RESTAURANTS} restaurants and the first ${FOUNDING_FARMERS} farmers`,
  /** "for your first 3 months", or "for an introductory period" while it's undecided */
  forPeriod: foundingPeriod ? `for your first ${foundingPeriod}` : 'for an introductory period',
};

export type JoinAudience = 'business' | 'farmer' | 'household';

/**
 * Where every "Join…" button on the public pages goes. Until launch that's the waitlist, with the
 * audience already chosen; at launch, point these at sign-up in this one place.
 */
export const joinHref = (as?: JoinAudience) => (as ? `/waitlist?as=${as}#join` : '/waitlist#join');
