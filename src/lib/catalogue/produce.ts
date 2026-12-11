import type { Farmer, HarvestDay, Product } from '@/types/catalogue.types';

export const HARVEST_LONG: Record<HarvestDay, string> = { Tue: 'Tuesday', Fri: 'Friday' };

/** "Roma Tomatoes (…)": with the local name when there is one */
export const produceTitle = (p: Product) => (p.localName ? `${p.name} (${p.localName})` : p.name);

/** "Mama Toyin · Abeokuta": the farm's short name and town, for cards and order lines */
export function farmLabel(farmer: Pick<Farmer, 'name' | 'location'> | undefined) {
  if (!farmer) return '';
  const words = farmer.name.split(' ');
  const short = words.length > 2 ? words.slice(0, -1).join(' ') : farmer.name;
  return `${short} · ${farmer.location.split(',')[0]}`;
}

/**
 * Status line over a produce card: kitchens see grade + harvest day ("Grade A · harvest Tue"),
 * homes see when it was picked ("Picked Friday").
 */
export function produceMeta(p: Product, business: boolean) {
  if (business) {
    return [p.grade && `Grade ${p.grade}`, p.harvestDay && `harvest ${p.harvestDay}`]
      .filter(Boolean)
      .join(' · ');
  }
  return p.harvestDay ? `Picked ${HARVEST_LONG[p.harvestDay]}` : '';
}
