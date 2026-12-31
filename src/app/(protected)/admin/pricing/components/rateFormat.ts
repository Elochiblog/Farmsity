import type { Rate } from '@/lib/api/pricing.api';
import { formatNaira } from '@/lib/utils';

/** "8%", "₦6,000", "50 kg" */
export function rateLabel(unit: Rate['unit'], value: number) {
  if (unit === 'bps') return `${value / 100}%`;
  if (unit === 'kobo') return formatNaira(value);
  return `${value} kg`;
}

/** What Ops types (percent, naira or kg) → the stored whole number, or null if it isn't a number. */
export function parseRateInput(unit: Rate['unit'], text: string): number | null {
  const n = Number(text.replace(/[,\s₦%]/g, ''));
  if (!text.trim() || !Number.isFinite(n)) return null;
  if (unit === 'bps') return Math.round(n * 100);
  if (unit === 'kobo') return Math.round(n * 100);
  return Math.round(n);
}

/** The stored value as Ops would type it. */
export const rateInput = (unit: Rate['unit'], value: number) =>
  unit === 'kg' ? String(value) : String(value / 100);

export const rateSuffix = (unit: Rate['unit']) =>
  unit === 'bps' ? '%' : unit === 'kg' ? 'kg' : undefined;

/** "Wed 30 Jan 2027" */
export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  });
