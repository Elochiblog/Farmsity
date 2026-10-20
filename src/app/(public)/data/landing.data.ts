import { ChartColumn, Sprout, Truck } from 'lucide-react';
import heroFarmers from '@/assets/images/landing/hero-farmers.webp';
import heroHouseholds from '@/assets/images/landing/hero-households.webp';
import heroVendors from '@/assets/images/landing/hero-vendors.webp';
import avatarFarmers from '@/assets/images/landing/avatar-farmers.webp';
import avatarHouseholds from '@/assets/images/landing/avatar-households.webp';
import avatarVendors from '@/assets/images/landing/avatar-vendors.webp';

/**
 * Rotating hero — one slide per audience (correction brief §1). Each slide swaps its photo too.
 * `photo.position` keeps faces in frame when the photo is cropped (object-position).
 * TODO before launch: replace the caption names with the real farmers pictured (brand: real, named farmers).
 */
export const heroSlides = [
  {
    audience: 'For Consumers',
    tag: 'For households · Starting in Lagos',
    title: 'Fresh produce, straight to your door.',
    body: 'No more market runs. Farmsity delivers verified, same-morning harvest produce from Nigerian smallholder farmers directly to your home.',
    cta: { label: 'Order Fresh Produce', href: '/sign-up/buyer' },
    photo: {
      src: heroHouseholds,
      alt: 'A farmer harvesting ripe tomatoes into a woven basket',
      position: '50% 50%',
    },
    farmer: { name: 'Ibrahim Musa', location: 'Abeokuta, Ogun State', avatar: avatarHouseholds },
  },
  {
    audience: 'For Food Businesses',
    tag: 'For food businesses · Starting in Lagos',
    title: 'Reliable supply. Stable prices. Never run short again.',
    body: 'Standing orders, bulk pricing, and guaranteed quality every week. Build your catering business on a supply chain you can trust.',
    cta: { label: 'Supply Your Business', href: '/sign-up/buyer?type=business' },
    photo: {
      src: heroVendors,
      alt: 'A buyer inspecting fresh yams with the farmer who grew them',
      position: '50% 45%',
    },
    farmer: { name: 'Biodun Fashola', location: 'Ibadan, Oyo State', avatar: avatarVendors },
  },
  {
    audience: 'For Farmers',
    tag: 'For smallholder farmers · Starting in Lagos',
    title: 'Sell your harvest faster. Get paid fairly.',
    body: 'Grow your reach beyond the middleman. Farmsity connects you directly to thousands of buyers across Nigeria — transparent pricing, guaranteed payment.',
    cta: { label: 'Join as a Farmer', href: '/sign-up/farmer' },
    photo: {
      src: heroFarmers,
      alt: 'A farmer pulling a fresh cassava harvest from the soil',
      position: '50% 30%',
    },
    farmer: { name: 'Mama Funke Alabi', location: 'Ogbomoso, Oyo State', avatar: avatarFarmers },
  },
] as const;

/** "Why Farmsity" — three equal columns; `tone` sets each card's accent colour. */
export const audienceColumns = [
  {
    tone: 'green',
    icon: Sprout,
    eyebrow: 'For Farmers',
    title: 'Grow your reach. Get paid fairly.',
    points: [
      'Sell produce within days, not weeks',
      'Transparent pricing — no middleman cut',
      'Escrow-backed, guaranteed bank payment',
      'Simple order tracking from your phone',
      'Access buyers across Nigeria, not just your local market',
    ],
    cta: { label: 'Join as a Farmer', href: '/sign-up/farmer' },
  },
  {
    tone: 'blue',
    icon: Truck,
    eyebrow: 'For Consumers',
    title: 'Fresh food. Zero hassle.',
    points: [
      'Verified fresh produce, harvested to order',
      'AI meal planner builds your shopping list',
      'Doorstep delivery in 2-hour windows',
      'Full traceability — know your farmer',
      'Quality guarantee or same-day replacement',
    ],
    cta: { label: 'Order Fresh Produce', href: '/sign-up/buyer' },
  },
  {
    tone: 'gold',
    icon: ChartColumn,
    eyebrow: 'For Food Businesses',
    title: 'Supply your kitchen. Reliably.',
    points: [
      'Guaranteed delivery windows for every event',
      'Stable, transparent pricing — no surprises',
      'Standing orders, set and forget',
      'Bulk pricing on all categories',
      'Net-30 invoicing on Premium plan',
    ],
    cta: { label: 'Supply Your Business', href: '/sign-up/buyer?type=business' },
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

/**
 * "Trusted by all sides" — three quotes per audience tab.
 * TODO before launch: replace vendor + farmer quotes with real, approved testimonials.
 */
export const testimonialTabs = [
  {
    value: 'consumers',
    label: 'Consumers',
    quotes: [
      {
        quote:
          "My Jollof tomatoes come from the same farm every week. I know Mama Toyin's name. That's trust I never got from the market.",
        name: 'Adaeze O.',
        location: 'Lekki Phase 1, Lagos',
      },
      {
        quote:
          'The AI Planner saved me 45 minutes of planning on Sunday. I typed "Egusi and Jollof for 4" and got the full shopping list instantly.',
        name: 'Tunde B.',
        location: 'Surulere, Lagos',
      },
      {
        quote:
          "The quality is consistently excellent. If anything is off, they replace it same-day — no argument. I've been ordering every week for six months.",
        name: 'Funmi A.',
        location: 'Ikeja, Lagos',
      },
    ],
  },
  {
    value: 'vendors',
    label: 'Food Businesses',
    quotes: [
      {
        quote:
          "We cater three weddings most weekends. Farmsity's delivery windows mean I'm never short on peppers an hour before service.",
        name: 'Chef Emeka N.',
        location: 'Victoria Island, Lagos',
      },
      {
        quote:
          'Standing orders changed everything. My restaurant gets the same quality every Monday without me making a single call.',
        name: 'Bisi K.',
        location: 'Yaba, Lagos',
      },
      {
        quote:
          'Prices are stable and clear. I can finally quote clients a month ahead without worrying the market will move.',
        name: 'Aisha M.',
        location: 'Ikoyi, Lagos',
      },
    ],
  },
  {
    value: 'farmers',
    label: 'Farmers',
    quotes: [
      {
        quote:
          'Before Farmsity, half my tomatoes spoiled waiting for middlemen. Now I sell within days and the money is in my account.',
        name: 'Mama Toyin A.',
        location: 'Abeokuta, Ogun State',
      },
      {
        quote:
          'I see exactly what buyers pay and what I receive. No more guessing, no more someone taking a cut in the dark.',
        name: 'Kamsi O.',
        location: 'Ijebu-Ode, Ogun State',
      },
      {
        quote:
          'My vegetables now reach households in Lagos I could never have reached from my village. My income has nearly doubled.',
        name: 'Chinyere N.',
        location: 'Osogbo, Osun State',
      },
    ],
  },
] as const;

export type TestimonialTab = (typeof testimonialTabs)[number]['value'];

/** Closing CTA cards — one per audience. */
export const ctaCards = [
  {
    tone: 'cream',
    eyebrow: 'For Consumers',
    title: 'No more market stress. Fresh at your door.',
    description:
      'Browse verified produce, plan meals with AI, and get farm-direct delivery to your home.',
    cta: { label: 'Order Fresh Produce', href: '/sign-up/buyer' },
  },
  {
    tone: 'soil',
    eyebrow: 'For Food Businesses',
    title: 'Your business depends on reliable supply.',
    description:
      'Standing orders, bulk pricing, guaranteed quality. First 3 orders free on any plan.',
    cta: { label: 'Supply Your Business', href: '/sign-up/buyer?type=business' },
  },
  {
    tone: 'green',
    eyebrow: 'For Farmers',
    title: 'Join the platform that pays you fairly.',
    description:
      'Starting in Lagos, rolling out city by city across Nigeria. Be an early partner farmer.',
    cta: { label: 'Join as a Farmer', href: '/sign-up/farmer' },
  },
] as const;
