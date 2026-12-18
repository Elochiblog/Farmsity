import { ChefHat, House, ShieldCheck, Sprout, Tractor, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import heroFarmers from '@/assets/images/landing/hero-farmers.webp';
import heroHouseholds from '@/assets/images/landing/hero-households.webp';
import heroVendors from '@/assets/images/landing/hero-vendors.webp';
import { siteConfig } from '@/lib/config/site.config';
import { DELIVERY_ZONES } from '@/lib/delivery/zones';
import type { WaitlistRole } from '@/lib/validations/waitlist.schema';

/**
 * Copy for the pre-launch /waitlist page (shared on social media). Only claims the business model
 * already makes: no invented stats, dates or prices. Update here when the launch plan firms up.
 */

const { launchCity } = siteConfig;

/** The Founding 100 period, or null while site.config still holds its "[period]" placeholder. */
export const foundingPeriod = siteConfig.founding.period.startsWith('[')
  ? null
  : siteConfig.founding.period;

export const hero = {
  eyebrow: `Launching soon in ${launchCity}`,
  title: 'Fresh food from farms you know by name.',
  body: `Farmsity brings produce from verified farms in Ogun and Oyo straight to ${launchCity} homes and kitchens. Join the waitlist to be first in line when we open in your area.`,
};

/** The form's "I'm joining for…" choice */
export const roleOptions: { value: WaitlistRole; label: string; icon: LucideIcon }[] = [
  { value: 'household', label: 'My home', icon: House },
  { value: 'business', label: 'My food business', icon: ChefHat },
  { value: 'farmer', label: 'My farm', icon: Tractor },
];

/** Area field label + example, per role */
export const areaField: Record<WaitlistRole, { label: string; placeholder: string }> = {
  household: { label: `Your area in ${launchCity}`, placeholder: 'e.g. Lekki, Yaba, Ikeja' },
  business: { label: 'Where is your kitchen?', placeholder: 'e.g. Victoria Island' },
  farmer: { label: 'Where is your farm?', placeholder: 'e.g. Abeokuta, Ogun State' },
};

/** Suggestions for the buyer area field (free text is still allowed) */
export const lagosAreas = [
  'Lekki',
  'Victoria Island',
  'Ikoyi',
  'Ajah',
  'Ikeja',
  'Maryland',
  'Ogba',
  'Yaba',
  'Surulere',
  'Gbagada',
  'Festac',
  'Ikorodu',
  'Magodo',
];

/** What success says, per role */
export const joinedCopy: Record<WaitlistRole, (area: string) => string> = {
  household: (area) =>
    `We'll email you as soon as deliveries open in ${area}. Your welcome email is on its way.`,
  business: (area) =>
    `Our team will reach out to set up your first trial week before we open in ${area}. Your welcome email is on its way.`,
  farmer: () =>
    'Our field team will contact you before launch to arrange a farm visit. Your welcome email is on its way.',
};

export const audiences: {
  role: WaitlistRole;
  title: string;
  points: string[];
  cta: string;
  photo: { src: StaticImageData; label: string; position?: string };
}[] = [
  {
    role: 'household',
    title: 'For homes',
    points: [
      'Tomatoes, peppers, greens and more, each from a named farm',
      'Delivered on Wednesday or Saturday, in a window you choose',
      'The delivery cost shown before you pay. No market run',
    ],
    cta: 'Join for my home',
    photo: {
      src: heroHouseholds,
      label: 'A farmer picking ripe tomatoes into a woven basket',
      position: '50% 55%',
    },
  },
  {
    role: 'business',
    title: 'For restaurants and caterers',
    points: [
      'Standing weekly orders for every branch',
      'A confirmed delivery window, from as early as 5am',
      'VAT invoices that name the farm behind every line',
    ],
    cta: 'Join for my business',
    photo: {
      src: heroVendors,
      label: 'A food buyer checking fresh yams with the farmer who grew them',
      position: '50% 40%',
    },
  },
  {
    role: 'farmer',
    title: 'For farmers in Ogun and Oyo',
    points: [
      `Sell straight to ${launchCity} restaurants and homes`,
      'Bring your harvest to your cluster point. We handle the rest',
      'Get paid on a set day, every time',
    ],
    cta: 'Join as a farmer',
    photo: {
      src: heroFarmers,
      label: 'A farmer pulling a fresh cassava harvest on her own farm',
      position: '50% 35%',
    },
  },
];

export const steps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ShieldCheck,
    title: 'We verify every farm',
    body: 'Our field team visits each farm and checks its produce before it can sell on Farmsity.',
  },
  {
    icon: Sprout,
    title: 'You order, they harvest',
    body: 'Pick what you need for a delivery window. Farms harvest to order, so nothing sits in a market for days.',
  },
  {
    icon: Truck,
    title: 'Delivered, farm named',
    body: 'It arrives in your window, with the farm, town and harvest day on every line of your order.',
  },
];

const zoneNames = DELIVERY_ZONES.map((z) => z.name);
const zoneList = `${zoneNames.slice(0, -1).join(', ')} and ${zoneNames.at(-1)}`;

export const faqs: { q: string; a: string }[] = [
  {
    q: 'When does Farmsity launch?',
    a: `Soon, area by area across ${launchCity}. Everyone on the waitlist hears before we open in their area, by email, and on WhatsApp if you ask for it.`,
  },
  {
    q: 'Which areas will you deliver to first?',
    a: `We're starting with ${zoneList}. Somewhere else in ${launchCity}? Join anyway: the waitlist helps us decide where to go next.`,
  },
  {
    q: 'Does joining cost anything?',
    a: "No. Joining is free and doesn't commit you to anything. You only pay when you place an order.",
  },
  {
    q: 'How do you choose your farmers?',
    a: 'Every farmer is visited by our field team, and their produce is checked, before they can sell. Each farm on Farmsity is named, so you always know where your food was grown.',
  },
  {
    q: "I'm a farmer. What happens after I join?",
    a: "We're starting with farms in Ogun and Oyo States. Our field team will contact you before launch to arrange a farm visit. Once you're verified, you can start selling.",
  },
  {
    q: 'What will you do with my details?',
    a: "We use them only to tell you about Farmsity's launch and to set up your account when we open. We never sell your details. You can ask us to remove them at any time.",
  },
];
