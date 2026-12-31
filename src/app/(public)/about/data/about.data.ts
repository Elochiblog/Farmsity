import { Sprout, Store, Scale } from 'lucide-react';
import farmersTomatoes from '@/assets/images/waitlist/farmers-tomatoes.webp';
import ugu from '@/assets/images/produce/pexels-ugu.webp';

/** Stock photos for now; captions stay general. Swap for our own once we have them. */
export const aboutPhotos = {
  hero: {
    src: farmersTomatoes,
    alt: 'Farmers sorting freshly picked tomatoes',
    position: '50% 45%',
  },
  starting: {
    src: ugu,
    alt: 'Leafy greens changing hands at a market',
    position: '50% 50%',
  },
};

export const building = [
  {
    icon: Store,
    title: 'For kitchens',
    body: 'Know where your food comes from and what it will cost.',
  },
  {
    icon: Sprout,
    title: 'For farmers',
    body: 'Know who is buying and when the money comes.',
  },
  {
    icon: Scale,
    title: 'For both',
    body: 'We tell the farmer and the kitchen the same truth, and every naira is on its own line.',
  },
] as const;

/** TODO: one line on each founder's background, and a real photo of each. */
export const founders = [
  { name: 'Shedrack Emekene', role: 'CEO' },
  { name: 'Elochukwu Allen', role: 'CTO' },
  { name: 'Ayotomiwa Adeusi', role: 'COO' },
] as const;
