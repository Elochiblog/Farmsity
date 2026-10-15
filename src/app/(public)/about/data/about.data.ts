import { Building2, Carrot, Sprout } from 'lucide-react';
import heroFarmers from '@/assets/images/landing/hero-farmers.webp';
import heroVendors from '@/assets/images/landing/hero-vendors.webp';
import { siteConfig } from '@/lib/config/site.config';

/** TODO before launch: swap in dedicated About photos (team / field ops) when available. */
export const aboutPhotos = {
  hero: {
    src: heroFarmers,
    alt: 'A smallholder farmer harvesting fresh cassava in Southwest Nigeria',
    position: '50% 35%',
  },
  team: {
    src: heroVendors,
    alt: 'A buyer and a farmer inspecting fresh yams together at a Lagos market',
    position: '50% 40%',
  },
};

export const missionPillars = [
  {
    icon: Sprout,
    title: 'Empower Farmers',
    body: `Smallholder farmers across Southwest Nigeria deserve fair, direct income. Every ${siteConfig.name} order cuts out intermediaries. Farmers set their prices, track their orders, and receive escrow-backed payment directly to their bank accounts.`,
  },
  {
    icon: Carrot,
    title: 'Fresher Food',
    body: `Mass-market supply chains harvest produce days before it reaches you. ${siteConfig.name} produce is harvested the morning of delivery — nutrients intact, flavour at peak. What you ordered left the farm at dawn.`,
  },
  {
    icon: Building2,
    title: 'Feed Nigeria Well',
    body: "Starting in Lagos — Africa's largest city — and rolling out city by city across Nigeria. We're building the infrastructure for a nation to eat sustainably, traceably, and fairly.",
  },
] as const;

export const teamStats = [
  { value: '22', label: 'Team members' },
  { value: '3', label: 'States with field ops' },
  { value: '4', label: 'Cities by end of 2026' },
] as const;
