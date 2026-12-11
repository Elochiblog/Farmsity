import type { Metadata } from 'next';
import { Info } from 'lucide-react';
import AppList from '@/components/AppList';
import AppNote from '@/components/AppNote';
import AppPageHeader from '@/components/AppPageHeader';
import AppPill, { type AppPillTone } from '@/components/AppPill';
import AppTable from '@/components/AppTable';
import { farmerById, payoutRuns, type PayoutRun } from '@/lib/data/mock.data';
import { COMMISSION_LABEL, afterCommission, commissionOf } from '@/lib/farmer/money';
import { formatNaira } from '@/lib/utils';

export const metadata: Metadata = { title: 'Payouts' };

const STATUS: Record<PayoutRun['status'], { label: string; tone: AppPillTone }> = {
  paid: { label: 'Paid', tone: 'success' },
  scheduled: { label: 'Scheduled', tone: 'info' },
  on_hold: { label: 'On hold', tone: 'warning' },
};

const tile = 'rounded-card border bg-white p-4 sm:p-5';

/**
 * Ops view of this week's farmer payouts: what each farm sold, the commission taken and what it
 * receives. Payouts go out once the buyer confirms delivery (or 24 hours after it); a quality
 * report holds the payout until Ops resolves it.
 */
export default function PayoutsPage() {
  const rows = payoutRuns.map((r) => ({
    ...r,
    farmer: farmerById(r.farmerId),
    netKobo: afterCommission(r.orderKobo),
    feeKobo: commissionOf(r.orderKobo),
  }));
  const sum = (status: PayoutRun['status']) =>
    rows.filter((r) => r.status === status).reduce((t, r) => t + r.netKobo, 0);
  const held = rows.filter((r) => r.status === 'on_hold');
  const tiles = [
    { label: 'Paid this week', value: formatNaira(sum('paid')), hint: 'Sent to farm accounts' },
    {
      label: 'Scheduled',
      value: formatNaira(sum('scheduled')),
      hint: 'Waiting for buyers to confirm',
    },
    {
      label: 'On hold',
      value: formatNaira(sum('on_hold')),
      hint: `${held.length} open quality ${held.length === 1 ? 'report' : 'reports'}`,
    },
    {
      label: 'Commission',
      value: formatNaira(rows.reduce((t, r) => t + r.feeKobo, 0)),
      hint: `${COMMISSION_LABEL} of produce sold`,
    },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Payouts"
        subtitle="This week's farmer payouts, sent once the buyer confirms delivery"
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className={tile}>
            <p className="b2-r text-ts sm:text-base">{t.label}</p>
            <p className="num mt-1.5 text-xl leading-tight font-bold text-text sm:text-2xl">
              {t.value}
            </p>
            <p className="f1-r mt-1.5 text-ts sm:text-sm">{t.hint}</p>
          </div>
        ))}
      </div>

      <AppNote tone="cream" icon={Info}>
        Farmers are paid once the buyer confirms delivery, or 24 hours after it. A quality report
        holds that farm&apos;s payout until Ops resolves it.
      </AppNote>

      <AppTable
        caption="Farmer payouts this week"
        rows={rows}
        rowKey={(r) => r.farmerId}
        stackBelow="lg"
        cards={
          <AppList>
            {rows.map((r) => (
              <li key={r.farmerId} className="space-y-1.5 p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="b2-b text-text">{r.farmer?.name}</p>
                  <AppPill tone={STATUS[r.status].tone}>{STATUS[r.status].label}</AppPill>
                </div>
                <p className="f1-r text-ts">
                  {r.deliveries} {r.deliveries === 1 ? 'delivery' : 'deliveries'} · Sold{' '}
                  <span className="num">{formatNaira(r.orderKobo)}</span> · Pays{' '}
                  <span className="num b2-b text-text">{formatNaira(r.netKobo)}</span>
                </p>
                {r.holdReason && <p className="f1-r text-gold-dark">{r.holdReason}</p>}
              </li>
            ))}
          </AppList>
        }
        columns={[
          {
            header: 'Farmer',
            cell: (r) => (
              <>
                <p className="b2-b text-text">{r.farmer?.name}</p>
                <p className="f1-r text-ts">{r.farmer?.location}</p>
              </>
            ),
          },
          { header: 'Deliveries', className: 'num text-text', cell: (r) => r.deliveries },
          {
            header: 'Produce sold',
            align: 'end',
            className: 'num whitespace-nowrap text-text',
            cell: (r) => formatNaira(r.orderKobo),
          },
          {
            header: `Commission (${COMMISSION_LABEL})`,
            align: 'end',
            className: 'num whitespace-nowrap text-ts',
            cell: (r) => `−${formatNaira(r.feeKobo)}`,
          },
          {
            header: 'Payout',
            align: 'end',
            className: 'num b2-b whitespace-nowrap text-text',
            cell: (r) => formatNaira(r.netKobo),
          },
          {
            header: 'Status',
            cell: (r) => (
              <>
                <AppPill tone={STATUS[r.status].tone}>{STATUS[r.status].label}</AppPill>
                {r.holdReason && <p className="f1-r mt-1 text-ts">{r.holdReason}</p>}
              </>
            ),
          },
        ]}
      />
    </div>
  );
}
