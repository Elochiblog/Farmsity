'use client';

import { Download } from 'lucide-react';
import AppButton from '@/components/AppButton';
import type { Payout } from '@/lib/data/mock.data';

const cell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

/** Downloads monthly earnings + payouts as a CSV (opens in Excel / Google Sheets). */
export default function ExportCsvButton({
  months,
  payouts,
}: {
  months: readonly { month: string; kobo: number }[];
  payouts: readonly Payout[];
}) {
  const download = () => {
    const rows = [
      ['Monthly earnings (2026)'],
      ['Month', 'Earnings (NGN)'],
      ...months.map((m) => [m.month, m.kobo / 100]),
      [],
      ['Payouts'],
      ['Payout', 'Date', 'Orders', 'Amount (NGN)', 'Status'],
      ...payouts.map((p) => [p.id, p.paidAt, p.orders, p.amountKobo / 100, p.status]),
    ];
    const csv = rows.map((r) => r.map(cell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), {
      href: url,
      download: 'farmsity-earnings-2026.csv',
    });
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <AppButton variant="secondary" size="sm" startIcon={<Download />} onClick={download}>
      Export CSV
    </AppButton>
  );
}
