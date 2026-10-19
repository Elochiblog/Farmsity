import { siteConfig } from '@/lib/config/site.config';

const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

/** 1840000 (kobo) → "₦18,400". Money is always handled as integer kobo. */
export function formatNaira(kobo: number) {
  return naira.format(kobo / 100);
}

/** Compact: 2460000000 kobo → "₦24.6M" */
export function formatNairaCompact(kobo: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(kobo / 100);
}

/** "2026-07-10" → "10 Jul 2026" */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

/** Greeting based on Lagos time */
export function greeting(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric',
      hour12: false,
      timeZone: 'Africa/Lagos',
    }).format(date),
  );
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

/** DEMO order reference: "FMS-2026101942" (date + 2 random digits). The API will issue real IDs. */
export function newOrderId(date = new Date()) {
  const ymd = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  return `${siteConfig.orderIdPrefix}-${ymd}${String(Math.floor(Math.random() * 100)).padStart(2, '0')}`;
}
