import { CircleCheck, Leaf, ShieldCheck, Smartphone, Star, Truck } from 'lucide-react';
import heroFarmers from '@/assets/images/landing/hero-farmers.webp';
import heroHouseholds from '@/assets/images/landing/hero-households.webp';
import heroVendors from '@/assets/images/landing/hero-vendors.webp';
import { siteConfig } from '@/lib/config/site.config';

/**
 * "The journey of your food" — four alternating steps; `tone` sets the number + icon accent.
 * TODO: add a real delivery photo for step 04 (`photo` is optional; a brand panel shows until then).
 */
export const journeySteps = [
  {
    tone: 'green',
    icon: ShieldCheck,
    title: 'Farmer Verification',
    body: `Every farmer on ${siteConfig.name} has been visited by our field team. We assess soil quality, water access, crop rotation practices, and post-harvest handling. Farmers sign a quality charter and receive a ${siteConfig.verifiedLabel} badge.`,
    photo: {
      src: heroFarmers,
      alt: 'A verified farmer pulling a fresh cassava harvest from the soil',
      position: '50% 30%',
    },
  },
  {
    tone: 'blue',
    icon: Smartphone,
    title: 'You Browse & Order',
    body: `Open ${siteConfig.name} on any device. Browse by produce type, meal occasion, or farm. Or let the AI Planner build your weekly shopping list from a recipe name. Every item shows its farmer, farm location, and harvest window.`,
    photo: {
      src: heroVendors,
      alt: 'A buyer inspecting fresh yams with the farmer who grew them',
      position: '50% 40%',
    },
  },
  {
    tone: 'green',
    icon: Leaf,
    title: 'Farmer Picks to Order',
    body: 'When you order, the farmer is notified immediately. Produce is harvested the morning of your delivery — not days before. Nothing sits in a warehouse. What you ordered this morning left the farm at dawn.',
    photo: {
      src: heroHouseholds,
      alt: 'A farmer hand-picking ripe tomatoes into a woven basket',
      position: '50% 55%',
    },
  },
  {
    tone: 'gold',
    icon: Truck,
    title: 'Doorstep Delivery',
    body: `${siteConfig.name} logistics riders collect from the farm and deliver within your 2-hour window. You get live tracking and a photo on arrival. If anything is not right, one tap flags it for a same-day resolution.`,
    photo: null,
  },
] as const;

/** "Our promises to you" — quality guarantees. */
export const promises = [
  {
    icon: CircleCheck,
    title: 'Freshness Guarantee',
    body: 'If your produce arrives in anything less than market-fresh condition, we replace it free the same day or issue a full refund.',
  },
  {
    icon: Star,
    title: 'Farmer Accountability',
    body: 'Every item is traceable to its farmer. If quality slips, we flag the farm and investigate. Farmers with repeat issues are offboarded.',
  },
  {
    icon: ShieldCheck,
    title: 'No Hidden Fees',
    body: 'The price you see is what you pay. Delivery is flat ₦800 for orders under ₦10k, free above. No surge pricing, no mystery charges.',
  },
] as const;
