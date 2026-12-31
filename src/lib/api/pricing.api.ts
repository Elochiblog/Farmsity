import { api } from './client';

/* Fees & pricing (farmsity-api /v1/pricing and /v1/admin/pricing). */

export type RateKey =
  | 'serviceFeeBps'
  | 'vatBps'
  | 'zoneLekkiViFeeKobo'
  | 'zoneIkejaFeeKobo'
  | 'bulkSurchargeKobo'
  | 'bulkMinKg'
  | 'homeMinBasketKobo'
  | 'commissionBps';

/** One change in the log. Scheduled = a farmer-rate change waiting out its notice. */
export interface RateChange {
  id: string;
  key: RateKey;
  label: string;
  oldValue: number;
  newValue: number;
  reason: string;
  /** ISO time it takes (or took) effect */
  effectiveFrom: string;
  status: 'applied' | 'scheduled' | 'cancelled';
  changedBy: { id: string; name: string } | null;
  createdAt: string;
  cancelledAt?: string;
  cancelledBy?: { id: string; name: string } | null;
}

export interface Rate {
  key: RateKey;
  label: string;
  /** bps: basis points (800 = 8%); kobo: money; kg: weight */
  unit: 'bps' | 'kobo' | 'kg';
  side: 'buyer' | 'farmer';
  value: number;
  defaultValue: number;
  min: number;
  max: number;
  scheduled?: RateChange;
}

export interface AdminPricing {
  rates: Rate[];
  changes: RateChange[];
  farmerNoticeDays: number;
}

export const pricingApi = {
  /** The rates in effect now (anyone). */
  current: () => api<{ rates: Record<RateKey, number>; asOf: string }>('/pricing'),
  /** Ops: every rate, scheduled changes and the log. */
  admin: () => api<AdminPricing>('/admin/pricing'),
  /** Ops: buyer rates apply at once, farmer rates after the notice period. */
  change: (body: { key: RateKey; value: number; reason: string }) =>
    api<RateChange>('/admin/pricing/changes', { method: 'POST', json: body }),
  /** Ops: cancel a change that has not taken effect yet. */
  cancel: (id: string) =>
    api<RateChange>(`/admin/pricing/changes/${id}/cancel`, { method: 'POST' }),
};
