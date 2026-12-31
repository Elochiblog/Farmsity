import {
  type FarmerOrderRequest,
  type FarmerPayout,
  farmerPayoutHistory,
  productById,
} from '@/lib/data/mock.data';
import type { FarmerWeek } from '@/lib/delivery/schedule';

/** Farmsity's fixed commission on each order (the first 50 farmers in the Founding 100 offer pay none until the offer ends). */
export const COMMISSION_RATE = 0.05;
export const COMMISSION_LABEL = `${COMMISSION_RATE * 100}%`;
/** Farm-gate collection price per crate. TODO: set the real rate (agreed at onboarding). */
export const FARM_GATE_RATE: string | null = null;
export const FARM_GATE_RATE_LABEL = FARM_GATE_RATE ?? '[₦ per crate]';
/** Founding 100 farmers: no commission until this date. TODO: set the real end date. */
export const FOUNDING_FARMERS_UNTIL = '[date]';

export const commissionOf = (kobo: number) => Math.round(kobo * COMMISSION_RATE);
export const afterCommission = (kobo: number) => kobo - commissionOf(kobo);

/** Request lines with their product, price and value. */
export function requestLines(r: Pick<FarmerOrderRequest, 'lines'>) {
  return r.lines.flatMap(({ productId, quantity }) => {
    const product = productById(productId);
    if (!product) return [];
    return [
      { product, quantity, priceKobo: product.priceKobo, kobo: product.priceKobo * quantity },
    ];
  });
}

export const requestValue = (r: Pick<FarmerOrderRequest, 'lines'>) =>
  requestLines(r).reduce((sum, l) => sum + l.kobo, 0);

/** "Restaurant, Lekki" */
export const buyerLabel = (r: Pick<FarmerOrderRequest, 'buyerType' | 'area'>) =>
  `${r.buyerType}, ${r.area}`;

/**
 * Accepted requests → what to bring to the cluster point:
 * [{ name: "Roma Tomatoes", unit: "kg", quantity: 26, kitchens: 2 }, …] and the total weight in kg.
 */
export function dropOffLoad(accepted: readonly FarmerOrderRequest[]) {
  const byProduct = new Map<
    string,
    { name: string; unit: string; quantity: number; kitchens: number }
  >();
  for (const r of accepted) {
    for (const { product, quantity } of requestLines(r)) {
      const row = byProduct.get(product.id) ?? {
        name: product.name,
        unit: product.unit,
        quantity: 0,
        kitchens: 0,
      };
      row.quantity += quantity;
      row.kitchens += 1;
      byProduct.set(product.id, row);
    }
  }
  const items = [...byProduct.values()];
  const kg = items.filter((i) => i.unit === 'kg').reduce((sum, i) => sum + i.quantity, 0);
  return { items, kg };
}

export type PayoutRow = Omit<FarmerPayout, 'deliveriesAgo' | 'status'> & {
  status: FarmerPayout['status'] | 'pending';
  /** ISO date of the delivery it pays for */
  deliveryIso: string;
  /** "Wed 11 Nov" */
  delivery: string;
  commissionKobo: number;
  receiveKobo: number;
};

/**
 * Payout rows, newest first: the next delivery (pending, from the accepted requests) and the
 * mock history placed on the real delivery days before it.
 */
export function payoutRows(week: FarmerWeek, accepted: readonly FarmerOrderRequest[]): PayoutRow[] {
  const row = (p: Omit<PayoutRow, 'commissionKobo' | 'receiveKobo'>): PayoutRow => ({
    ...p,
    commissionKobo: commissionOf(p.orderKobo),
    receiveKobo: afterCommission(p.orderKobo),
  });

  const pendingKobo = accepted.reduce((sum, r) => sum + requestValue(r), 0);
  const pending = pendingKobo
    ? [
        row({
          id: 'PAY-NEXT',
          deliveryIso: week.delivery.iso,
          delivery: week.delivery.short,
          produce: [
            ...new Set(accepted.flatMap((r) => requestLines(r).map((l) => l.product.name))),
          ].join(', '),
          orderKobo: pendingKobo,
          status: 'pending',
        }),
      ]
    : [];

  return [
    ...pending,
    ...farmerPayoutHistory.flatMap(({ deliveriesAgo, ...p }) => {
      const day = week.previous[deliveriesAgo - 1];
      return day ? [row({ ...p, deliveryIso: day.iso, delivery: day.short })] : [];
    }),
  ];
}
