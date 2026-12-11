import { CalendarDays, ReceiptText, Sprout } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import heroFarmers from '@/assets/images/landing/hero-farmers.webp';
import heroHouseholds from '@/assets/images/landing/hero-households.webp';
import heroVendors from '@/assets/images/landing/hero-vendors.webp';
import efoTete from '@/assets/images/produce/efo-tete.webp';
import freshTatashe from '@/assets/images/produce/fresh-tatashe.webp';
import rodo from '@/assets/images/produce/rodo.webp';
import romaTomatoes from '@/assets/images/produce/roma-tomatoes.webp';
import ugu from '@/assets/images/produce/ugu.webp';
import whiteOnions from '@/assets/images/produce/white-onions.webp';
import { siteConfig } from '@/lib/config/site.config';

/**
 * Homepage content (Figma: Homepage v2).
 * Photos: `label` names the real Farmsity shot each slot needs (brand brief: no stock imagery) — it's
 * the alt text, and the placeholder caption if `src` is removed. `position` = CSS object-position.
 * TODO before launch: swap in real photos of the named farms, kitchens and produce.
 */
type Photo = { src?: StaticImageData; label: string; position?: string };

/** Rotating hero — one slide per audience. Each slide has its own primary CTA. */
export const heroSlides: {
  audience: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  photo: Photo;
}[] = [
  {
    audience: 'Food businesses',
    eyebrow: 'For restaurants, caterers and food vendors',
    title: 'Your kitchens, stocked from farms you know by name.',
    body: 'Weekly orders for every branch, delivered in a confirmed window, with prices you see before you order.',
    cta: { label: 'Book a trial week', href: '/sign-up/buyer?type=business' },
    secondaryCta: { label: "See this week's produce", href: '#this-week' },
    photo: {
      src: heroVendors,
      label: 'A food buyer checking fresh yams with the farmer who grew them',
      position: '50% 40%',
    },
  },
  {
    audience: 'Households',
    eyebrow: `For ${siteConfig.launchCity} homes`,
    title: 'Fresh from named farms. No market run.',
    body: 'Tomatoes, peppers and greens from Ogun and Oyo farms, delivered in a window that suits you, with the delivery cost shown before you pay.',
    cta: { label: 'Order your first basket', href: '/sign-up/buyer' },
    photo: {
      src: heroHouseholds,
      label: 'A farmer picking ripe tomatoes into a woven basket',
      position: '50% 55%',
    },
  },
  {
    audience: 'Farmers',
    eyebrow: 'For farmers in Ogun and Oyo',
    title: `Sell straight to ${siteConfig.launchCity} kitchens. Get paid on time.`,
    body: `We bring you restaurants and caterers in ${siteConfig.launchCity}. Bring your harvest to your cluster point, and you're paid on a set day.`,
    cta: { label: 'Register your farm', href: '/sign-up/farmer' },
    photo: {
      src: heroFarmers,
      label: 'A farmer pulling a fresh cassava harvest on her own farm',
      position: '50% 35%',
    },
  },
];

/** Hero stats — used on How It Works. Replace with live numbers once the API exists. */
export const heroStats = [
  { value: '3,800+', label: 'Households served' },
  { value: '89', label: 'Verified farmers' },
  { value: '96%', label: 'Fulfilment rate' },
] as const;

/** The three promises under the hero */
export const valueProps = [
  { icon: Sprout, title: 'Know your farm', body: 'A named, verified farm behind every item.' },
  {
    icon: CalendarDays,
    title: 'Plan your week',
    body: 'A delivery window confirmed before you pay.',
  },
  {
    icon: ReceiptText,
    title: 'Pay a fair price',
    body: 'Farm prices, with every fee on its own line.',
  },
] as const;

/** "Every item has a named farm" — a sample order showing where each line came from */
export const sampleOrder = {
  title: 'Wednesday order · Ewa Kitchen & Grill',
  lines: [
    { item: 'Fresh tomatoes', quantity: '20 kg', farm: "Mama Toyin's Farm, Abeokuta" },
    { item: 'Tatashe', quantity: '8 kg', farm: 'Adeyemi Farm, Odeda' },
    { item: 'Ugu', quantity: '4 bunches', farm: 'Ifo Greens, Ifo' },
  ],
  harvestDay: 'Tuesday',
} as const;

/**
 * "This week from our farms". `productId` links the + button to the catalogue item it adds to the
 * basket; items without one send the buyer to Browse instead.
 */
export const weeklyProduce: {
  id: string;
  name: string;
  farm: string;
  priceKobo: number;
  unit: string;
  harvestDay: string;
  productId?: string;
  photo: Photo;
}[] = [
  {
    id: 'tomatoes',
    name: 'Fresh tomatoes',
    farm: "Mama Toyin's Farm, Abeokuta",
    priceKobo: 180_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    productId: 'p_1',
    photo: { src: romaTomatoes, label: 'Fresh tomatoes' },
  },
  {
    id: 'tatashe',
    name: 'Tatashe',
    farm: 'Adeyemi Farm, Odeda',
    priceKobo: 220_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    productId: 'p_2',
    photo: { src: freshTatashe, label: 'Tatashe peppers' },
  },
  {
    id: 'ata-rodo',
    name: 'Ata rodo',
    farm: 'Adeyemi Farm, Odeda',
    priceKobo: 350_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    productId: 'p_4',
    photo: { src: rodo, label: 'Ata rodo peppers' },
  },
  {
    id: 'ugu',
    name: 'Ugu',
    farm: 'Ifo Greens, Ifo',
    priceKobo: 80_000,
    unit: 'bunch',
    harvestDay: 'Tuesday',
    productId: 'p_7',
    photo: { src: ugu, label: 'Ugu and fresh vegetables' },
  },
  {
    id: 'onions',
    name: 'Onions',
    farm: 'Owode Growers, Obafemi Owode',
    priceKobo: 120_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    productId: 'p_6',
    photo: { src: whiteOnions, label: 'Onions' },
  },
  {
    id: 'yam',
    name: 'Yam',
    farm: 'Owode Growers, Obafemi Owode',
    priceKobo: 150_000,
    unit: 'tuber',
    harvestDay: 'Tuesday',
    // Cropped to the yam baskets in the market photo until we have a yam shot
    photo: { src: heroVendors, label: 'Yam tubers in woven baskets', position: '45% 72%' },
  },
];

/**
 * "The farms behind your orders" — example profiles until farmers give consent.
 * Never add phone numbers or exact locations here.
 */
export const featuredFarms: {
  name: string;
  crop: string;
  town: string;
  years: number;
  rating: number;
  verified: boolean;
  photo: Photo;
}[] = [
  {
    name: "Mama Toyin's Farm",
    crop: 'Tomatoes',
    town: 'Abeokuta',
    years: 14,
    rating: 4.8,
    verified: true,
    photo: {
      src: heroFarmers,
      label: "A farmer at work on Mama Toyin's Farm",
      position: '50% 30%',
    },
  },
  {
    name: 'Kamsi, Ifo Greens',
    crop: 'Leafy greens',
    town: 'Ifo',
    years: 11,
    rating: 4.8,
    verified: true,
    photo: { src: efoTete, label: 'Leafy greens growing at Ifo Greens' },
  },
  {
    name: 'Adeyemi Farm',
    crop: 'Peppers',
    town: 'Odeda',
    years: 9,
    rating: 4.8,
    verified: true,
    photo: {
      src: heroHouseholds,
      label: 'A farmer harvesting at Adeyemi Farm',
      position: '50% 25%',
    },
  },
];

/** Founding 100 launch offer — one card per side of the market */
export const foundingOffers = [
  {
    title: 'Founding 100 restaurants',
    body: `No service fee for your first ${siteConfig.founding.period}. Produce, delivery and VAT are charged as normal.`,
    cta: { label: 'Join as a founding restaurant', href: '/sign-up/buyer?type=business' },
    variant: 'primary',
  },
  {
    title: 'Founding 100 farmers',
    body: `No commission for your first ${siteConfig.founding.period}. Bring your harvest to your cluster point as usual.`,
    cta: { label: 'Register as a founding farmer', href: '/sign-up/farmer' },
    variant: 'outline',
  },
] as const;
