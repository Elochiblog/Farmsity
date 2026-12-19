import {
  CalendarDays,
  ChefHat,
  House,
  MapPinned,
  ReceiptText,
  Sprout,
  Tractor,
  Truck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import farmersTomatoes from '@/assets/images/waitlist/farmers-tomatoes.webp';
import homeCook from '@/assets/images/waitlist/home-cook.webp';
import kitchenCook from '@/assets/images/waitlist/kitchen-cook.webp';
import { siteConfig } from '@/lib/config/site.config';
import type { WaitlistRole } from '@/lib/validations/waitlist.schema';

/**
 * Copy for the pre-launch /waitlist page (shared on social media). Follows the promise ledger in
 * the Brand Communication Bible: what isn't true yet is said as a plan ("we will"), with no launch
 * date, delivery areas, payout day, VAT or fee rates. Check the ledger before changing a line.
 * Photos are licensed stock (Pexels): captions stay general, never "our farm" or "our kitchen".
 */

const { launchCity } = siteConfig;

/** The Founding 100 period, or null while site.config still holds its "[period]" placeholder. */
export const foundingPeriod = siteConfig.founding.period.startsWith('[')
  ? null
  : siteConfig.founding.period;

export const hero = {
  eyebrow: `Launching soon in ${launchCity}`,
  title: 'Fresh food from farms you know by name.',
  body: `Vegetables, tubers, poultry, eggs and fish. We're building Farmsity to connect ${launchCity} kitchens to farmers in Ogun, Oyo and nearby states, starting with restaurants.`,
};

/** The three points under the headline */
export const valueProps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Sprout,
    title: 'Know your farm',
    body: 'Every item will name the farm, the town and the day it was picked.',
  },
  {
    icon: CalendarDays,
    title: 'Plan your week',
    body: "We'll deliver on fixed mornings, so you can plan your week.",
  },
  {
    icon: ReceiptText,
    title: 'See the full price',
    body: "You'll see every fee on its own line before you pay.",
  },
];

/** The form's "I'm joining for…" choice */
export const roleOptions: { value: WaitlistRole; label: string; icon: LucideIcon }[] = [
  { value: 'business', label: 'My food business', icon: ChefHat },
  { value: 'farmer', label: 'My farm', icon: Tractor },
  { value: 'household', label: 'My home', icon: House },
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
    `We're starting with restaurants, and homes come next. We'll email you when we open to homes in ${area}. Your welcome email is on its way.`,
  business: () =>
    "We're starting with restaurants. Our team will contact you before we open to learn what your kitchen buys. Your welcome email is on its way.",
  farmer: () =>
    'Our team will contact you to arrange a farm visit, at no cost to you. Your welcome email is on its way.',
};

export const audiences: {
  role: WaitlistRole;
  title: string;
  points: string[];
  cta: string;
  photo: { src: StaticImageData; label: string; position?: string };
}[] = [
  {
    role: 'business',
    title: 'For restaurants and caterers',
    points: [
      'Vegetables and tubers, plus chicken, eggs and fish, each from a named farm',
      'Deliveries planned before service, on fixed mornings',
      'Invoices that name the farm behind every line',
    ],
    cta: 'Join as a restaurant',
    photo: {
      src: kitchenCook,
      label: 'A cook in a red apron preparing fresh greens in a kitchen',
      position: '50% 35%',
    },
  },
  {
    role: 'farmer',
    title: 'For farmers',
    points: [
      `Sell to ${launchCity} restaurants`,
      'Our team visits your farm first, at no cost to you',
      'Crops, poultry, eggs, fish and other livestock are all welcome',
    ],
    cta: 'Join as a farmer',
    photo: {
      src: farmersTomatoes,
      label: 'Farmers smiling beside baskets of harvested tomatoes',
      position: '50% 45%',
    },
  },
  {
    role: 'household',
    title: 'For homes',
    points: [
      'Homes join once our restaurant routes are running',
      "Join now and we'll tell you first",
      'Tell us your area, so we know where to go next',
    ],
    cta: 'Join for my home',
    photo: {
      src: homeCook,
      label: 'A smiling woman cooking at home',
      position: '50% 30%',
    },
  },
];

export const steps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: MapPinned,
    title: 'We visit the farm',
    body: 'Before a farm can sell on Farmsity, our team visits it. The visit costs the farmer nothing.',
  },
  {
    icon: Sprout,
    title: 'You order, farms harvest',
    body: "You'll pick what you need for the week, and farms will harvest to order.",
  },
  {
    icon: Truck,
    title: 'It arrives with the farm named',
    body: 'Every line of your order will show the farm, the town and the day it was picked.',
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'When does Farmsity launch?',
    a: `We'll open area by area across ${launchCity}, starting with restaurants. Everyone on the waitlist hears from us by email before we open in their area, and on WhatsApp if you ask for it.`,
  },
  {
    q: 'Which areas will you deliver to first?',
    a: `We're starting with restaurants in a few areas of ${launchCity}. Tell us your area when you join: the waitlist helps decide where we go next.`,
  },
  {
    q: 'What will you sell?',
    a: 'Tomatoes, peppers, onions, leafy greens, yam and other crops, plus poultry, eggs, fish and other livestock. What is available each week will depend on what the farms confirm.',
  },
  {
    q: 'When can homes order?',
    a: "We're starting with restaurants. Homes come next. Join the waitlist and you'll hear first.",
  },
  {
    q: 'Does joining cost anything?',
    a: "No. Joining is free and doesn't commit you to anything.",
  },
  {
    q: 'How do you choose your farmers?',
    a: 'Our team visits each farm before it can sell on Farmsity. Every item will show the farm it came from.',
  },
  {
    q: "I'm a farmer. What happens after I join?",
    a: "Our team will contact you to arrange a farm visit, at no cost to you. We're still finishing how collection and payment will work, and we'll bring it to you in writing before your first order.",
  },
  {
    q: 'What will you do with my details?',
    a: 'We use them to tell you about the launch and to plan where we open first. We never sell them, and you can ask us to delete them at any time. Our privacy policy has the details.',
  },
];
