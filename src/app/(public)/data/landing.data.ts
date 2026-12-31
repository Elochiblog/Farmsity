import type { StaticImageData } from 'next/image';
import catfish from '@/assets/images/produce/pexels-catfish.webp';
import chicken from '@/assets/images/produce/pexels-chicken.webp';
import goats from '@/assets/images/produce/pexels-goats.webp';
import onions from '@/assets/images/produce/pexels-onions.webp';
import rodo from '@/assets/images/produce/pexels-rodo.webp';
import tatashe from '@/assets/images/produce/pexels-tatashe.webp';
import tomatoes from '@/assets/images/produce/pexels-tomatoes.webp';
import ugu from '@/assets/images/produce/pexels-ugu.webp';
import yam from '@/assets/images/produce/pexels-yam.webp';
import farmersTomatoes from '@/assets/images/waitlist/farmers-tomatoes.webp';
import homeCook from '@/assets/images/waitlist/home-cook.webp';
import kitchenCook from '@/assets/images/waitlist/kitchen-cook.webp';
import { foundingPeriod, joinHref, type JoinAudience } from '@/lib/config/site.config';
import { farmers } from '@/lib/data/mock.data';

/**
 * Homepage copy, from the website review and the Brand Communication Bible's promise ledger: what
 * isn't true yet is a plan ("we will"), with no launch date, delivery areas, payout day or fees.
 * Photos are licensed stock (Pexels) until we have our own: captions stay general, never "our farm"
 * or "our kitchen". `position` is the CSS object-position.
 */
type Photo = { src?: StaticImageData; label: string; position?: string };

/** The hero slider: restaurants, farmers, homes (who we serve first), one button each. */
export const heroSlides: {
  audience: JoinAudience;
  title: string;
  body: string;
  cta: { label: string; href: string };
  photo: Photo;
}[] = [
  {
    audience: 'business',
    title: 'Your kitchen, stocked from farms we have visited.',
    body: 'Coming first to Lagos restaurants: weekly orders for every branch, with every fee on its own line.',
    cta: { label: 'Join as a restaurant', href: joinHref('business') },
    photo: {
      src: kitchenCook,
      label: 'A chef preparing fresh greens in a restaurant kitchen',
      position: '60% 35%',
    },
  },
  {
    audience: 'farmer',
    title: 'Sell to Lagos restaurants, every week.',
    body: 'Our team visits your farm first, at no cost to you. Join now to be one of our first farmers.',
    cta: { label: 'Join as a farmer', href: joinHref('farmer') },
    photo: {
      src: farmersTomatoes,
      label: 'Farmers smiling with their tomato harvest',
      position: '50% 40%',
    },
  },
  {
    audience: 'household',
    title: 'Know whose farm your food came from.',
    body: "Homes are next, once our restaurant routes are running. Join the waitlist now and you'll be first to order.",
    cta: { label: 'Join the waitlist', href: joinHref('household') },
    photo: {
      src: homeCook,
      label: 'A woman cooking a meal at home',
      position: '50% 25%',
    },
  },
];

/** "Every item will name its farm": a sample order showing where each line came from */
export const sampleOrder = {
  title: 'A sample order',
  lines: [
    { item: 'Tomatoes', quantity: '20 kg', farm: "Mama Toyin's Farm, Abeokuta" },
    { item: 'Tatashe', quantity: '8 kg', farm: 'Adeyemi Farm, Odeda' },
    { item: 'Ugu', quantity: '4 bunches', farm: 'Ifo Greens, Ifo' },
  ],
  harvestDay: 'Tuesday',
} as const;

/**
 * "This week from farms we have visited": examples of how produce will be listed. Prices are the only
 * money shown here (no service fee or delivery line). Livestock cards carry no day: we don't promise a
 * slaughter or collection day until the farm has confirmed it.
 */
export const weeklyProduce: {
  id: string;
  name: string;
  farm: string;
  priceKobo: number;
  unit: string;
  harvestDay?: string;
  photo: Photo;
}[] = [
  {
    id: 'tomatoes',
    name: 'Tomatoes',
    farm: "Mama Toyin's Farm, Abeokuta",
    priceKobo: 180_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    photo: { src: tomatoes, label: 'Roma tomatoes' },
  },
  {
    id: 'tatashe',
    name: 'Tatashe',
    farm: 'Adeyemi Farm, Odeda',
    priceKobo: 220_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    photo: { src: tatashe, label: 'Red bell peppers' },
  },
  {
    id: 'ata-rodo',
    name: 'Ata rodo',
    farm: 'Adeyemi Farm, Odeda',
    priceKobo: 350_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    photo: { src: rodo, label: 'Scotch bonnet peppers' },
  },
  {
    id: 'ugu',
    name: 'Ugu',
    farm: 'Ifo Greens, Ifo',
    priceKobo: 80_000,
    unit: 'bunch',
    harvestDay: 'Tuesday',
    photo: { src: ugu, label: 'Women trading leafy greens at a market', position: '50% 60%' },
  },
  {
    id: 'onions',
    name: 'Onions',
    farm: 'Owode Growers, Obafemi Owode',
    priceKobo: 120_000,
    unit: 'kg',
    harvestDay: 'Tuesday',
    photo: { src: onions, label: 'Red onions' },
  },
  {
    id: 'yam',
    name: 'Yam',
    farm: 'Owode Growers, Obafemi Owode',
    priceKobo: 150_000,
    unit: 'tuber',
    harvestDay: 'Tuesday',
    photo: { src: yam, label: 'Yam tubers in a wheelbarrow at a market', position: '50% 60%' },
  },
  {
    id: 'chicken',
    name: 'Chicken (whole, dressed)',
    farm: 'Bakare Poultry, Odeda',
    priceKobo: 950_000,
    unit: 'bird',
    photo: { src: chicken, label: 'Chickens on a poultry farm' },
  },
  {
    id: 'eggs',
    name: 'Eggs (crate of 30)',
    farm: 'Bakare Poultry, Odeda',
    priceKobo: 580_000,
    unit: 'crate',
    // Our own photo comes from the first poultry farm visit
    photo: { label: 'A crate of eggs' },
  },
  {
    id: 'catfish',
    name: 'Catfish',
    farm: 'Alade Fish Farm, Ikenne',
    priceKobo: 420_000,
    unit: 'kg',
    photo: { src: catfish, label: 'A fish farmer holding fresh fish', position: '30% 80%' },
  },
  {
    id: 'goat-meat',
    name: 'Goat meat',
    farm: 'Alade Farm, Ikenne',
    priceKobo: 750_000,
    unit: 'kg',
    photo: { src: goats, label: 'Goats on a farm in Abeokuta', position: '50% 60%' },
  },
];

/** "The farms": example farm cards, the same sample farms as The farms page. */
export const featuredFarms = ['mama-toyin-adeyemi', 'tunde-bakare', 'kamsi-obi'].map((slug) =>
  farmers.find((f) => f.slug === slug)!,
);

const forPeriod = foundingPeriod
  ? `for your first ${foundingPeriod}`
  : 'for an introductory period';

/** Founding 100 launch offer: one card per side, worded like the waitlist's */
export const foundingOffers = [
  {
    title: 'The first 100 restaurants',
    body: `No service fee ${forPeriod}. Produce and delivery are charged as normal.`,
    cta: { label: 'Claim a restaurant spot', href: joinHref('business') },
  },
  {
    title: 'The first 100 farmers',
    body: `No commission ${forPeriod}. Our team visits your farm first, at no cost to you.`,
    cta: { label: 'Claim a farmer spot', href: joinHref('farmer') },
  },
] as const;
