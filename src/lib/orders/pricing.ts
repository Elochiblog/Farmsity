import { productById } from '@/lib/data/mock.data';
import type { DeliveryZone } from '@/lib/delivery/zones';
import type { OrderLine } from '@/types/order.types';

/**
 * What a buyer pays on top of the produce. Farms are paid their full weekly price; Farmsity's
 * service fee covers verification, quality checks and support. VAT applies to our fee and the
 * delivery, never to the (VAT-exempt) produce.
 * TODO(Phase 3): read the rates from GET /settings/pricing.
 */
export const SERVICE_FEE_RATE = 0.05;
export const SERVICE_FEE_LABEL = '5%';
export const VAT_RATE = 0.075;
export const VAT_LABEL = '7.5%';

/** Orders heavier than this need a second van run: a flat surcharge is added to delivery. */
export const BULK_KG = 150;
export const BULK_SURCHARGE_KOBO = 500_000;

/** Units weighed in kg (bunches, hands and pieces are counted). */
const WEIGHED = new Set(['kg']);

/** Rough weight of an order: kg lines count as-is, other units are ignored. */
export function orderKg(lines: OrderLine[]) {
  return lines.reduce((sum, l) => {
    const p = productById(l.productId);
    return p && WEIGHED.has(p.unit) ? sum + l.quantity : sum;
  }, 0);
}

export interface OrderCharges {
  subtotalKobo: number;
  serviceKobo: number;
  deliveryKobo: number;
  /** Second-van surcharge for bulk orders (0 when not bulk) */
  surchargeKobo: number;
  vatKobo: number;
  totalKobo: number;
}

/** Service fee, VAT and total for a produce subtotal and delivery fee. */
export function orderCharges(
  subtotalKobo: number,
  deliveryKobo: number,
  surchargeKobo = 0,
): OrderCharges {
  const serviceKobo = Math.round(subtotalKobo * SERVICE_FEE_RATE);
  const vatKobo = Math.round((serviceKobo + deliveryKobo + surchargeKobo) * VAT_RATE);
  return {
    subtotalKobo,
    serviceKobo,
    deliveryKobo,
    surchargeKobo,
    vatKobo,
    totalKobo: subtotalKobo + serviceKobo + deliveryKobo + surchargeKobo + vatKobo,
  };
}

/** Business orders: flat fee for the kitchen's zone, plus the surcharge past BULK_KG. */
export function businessCharges(
  subtotalKobo: number,
  lines: OrderLine[],
  zone: DeliveryZone | undefined,
) {
  const bulk = orderKg(lines) > BULK_KG;
  return {
    bulk,
    ...orderCharges(subtotalKobo, zone?.feeKobo ?? 0, bulk ? BULK_SURCHARGE_KOBO : 0),
  };
}
