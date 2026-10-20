import type { Metadata } from 'next';
import { Package, Star, TrendingUp } from 'lucide-react';
import AppBarChart from '@/components/AppBarChart';
import AppStatCard from '@/components/AppStatCard';
import { getSession } from '@/lib/auth/session';
import {
  farmerById,
  farmerMonthlyEarnings,
  farmerMonthSummary as month,
  farmerPayouts,
} from '@/lib/data/mock.data';
import { formatNaira, formatNairaCompact } from '@/lib/utils';
import PayoutList from '../components/PayoutList';
import EarningsHero from './components/EarningsHero';
import ExportCsvButton from './components/ExportCsvButton';

export const metadata: Metadata = { title: 'Earnings' };

export default async function FarmerEarningsPage() {
  const user = await getSession();
  const farmer = farmerById('f_1')!;
  const total = farmerMonthlyEarnings.reduce((sum, m) => sum + m.kobo, 0);

  return (
    <div className="space-y-6">
      <EarningsHero
        userId={user.id}
        farmer={farmer}
        partnerSince={month.partnerSince}
        totalKobo={total}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <AppStatCard
          tone="highlight"
          icon={TrendingUp}
          label="This Month"
          value={formatNaira(month.earningsKobo)}
        />
        <AppStatCard icon={Package} label="Orders Fulfilled" value={farmer.ordersCount} />
        <AppStatCard
          icon={Star}
          label="Avg. Rating"
          value={farmer.rating}
          className="col-span-2 lg:col-span-1"
        />
      </div>

      <section
        aria-labelledby="monthly"
        className="rounded-card border bg-surface p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="monthly" className="b1-b text-text">
            Monthly Earnings
          </h2>
          <ExportCsvButton months={farmerMonthlyEarnings} payouts={farmerPayouts} />
        </div>
        <AppBarChart
          className="mt-6"
          label="Monthly earnings, 2026"
          data={farmerMonthlyEarnings.map((m) => ({
            label: m.month,
            value: m.kobo,
            display: formatNairaCompact(m.kobo),
          }))}
        />
      </section>

      <section
        aria-labelledby="payouts"
        className="rounded-card border bg-surface p-5 shadow-xs sm:p-6"
      >
        <h2 id="payouts" className="b1-b text-text">
          Payout History
        </h2>
        <p className="f1-r mt-1 text-ts">
          Paid weekly to your bank once buyers confirm delivery (escrow-backed).
        </p>
        <PayoutList payouts={farmerPayouts} className="mt-2" />
      </section>
    </div>
  );
}
