import { ChefHat, Sprout, Truck } from 'lucide-react';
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
    audience: 'For Vendors & Caterers',
    tag: 'For food businesses · Starting in Lagos',
    title: 'Reliable supply. Stable prices. Never run short again.',
    body: 'Standing orders, bulk pricing, and guaranteed quality every week. Build your catering business on a supply chain you can trust.',
    cta: { label: 'Supply Your Business', href: '/sign-up/buyer?type=vendor' },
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
