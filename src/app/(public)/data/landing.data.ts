import { ChefHat, Sprout, Truck } from 'lucide-react';

/** Rotating hero — one slide per audience (correction brief §1). */
export const heroSlides = [
  {
    audience: 'For Consumers',
    title: 'Fresh produce, straight to your door.',
    body: 'No more market runs. Verified, same-morning harvest from Nigerian smallholder farmers delivered to your home.',
    cta: { label: 'Order Fresh Produce', href: '/sign-up/buyer' },
  },
  {
    audience: 'For Vendors & Caterers',
    title: 'Reliable supply. Stable prices.',
    body: 'Never run short again. Standing orders, bulk pricing and guaranteed delivery windows for your kitchen.',
    cta: { label: 'Supply Your Business', href: '/sign-up/buyer?type=vendor' },
  },
  {
    audience: 'For Farmers',
    title: 'Sell your harvest faster. Get paid fairly.',
    body: 'Grow your reach beyond the middleman. Transparent pricing and secure, escrow-backed payment to your bank.',
    cta: { label: 'Join as a Farmer', href: '/sign-up/farmer' },
  },
] as const;

/** "Why Farmsity" — three equal columns. */
export const audienceColumns = [
  {
    icon: Sprout,
    eyebrow: 'For Farmers',
    title: 'Grow your reach. Get paid fairly.',
    points: [
      'Sell produce within days, not weeks',
      'Transparent pricing — no middleman cut',
      'Escrow-backed, guaranteed bank payment',
      'Simple order tracking from your phone',
    ],
    cta: { label: 'Join as a Farmer', href: '/sign-up/farmer' },
  },
  {
    icon: Truck,
    eyebrow: 'For Consumers',
    title: 'Fresh food. Zero hassle.',
    points: [
      'Verified fresh produce, harvested to order',
      'AI meal planner builds your list',
      'Doorstep delivery in 2-hour windows',
      'Quality guarantee or same-day replacement',
    ],
    cta: { label: 'Order Fresh Produce', href: '/sign-up/buyer' },
  },
  {
    icon: ChefHat,
    eyebrow: 'For Vendors & Caterers',
    title: 'Supply your kitchen. Reliably.',
    points: [
      'Guaranteed delivery windows',
      'Stable, transparent pricing',
      'Standing orders — set and forget',
      'No minimum order quantities',
    ],
    cta: { label: 'Supply Your Business', href: '/sign-up/buyer?type=vendor' },
  },
] as const;

/** Hero stats — replace with live numbers once the API exists. */
export const heroStats = [
  { value: '3,800+', label: 'Households served' },
  { value: '89', label: 'Verified farmers' },
  { value: '96%', label: 'Fulfilment rate' },
] as const;

export const trustPoints = [
  'Every farmer verified',
  'Quality guaranteed on every order',
  'Same-day harvest-to-door delivery',
] as const;
