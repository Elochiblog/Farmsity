import type { Metadata } from 'next';
import { ArrowRight, Flag, Info, Package, TrendingUp } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import AppList from '@/components/AppList';
import AppNote from '@/components/AppNote';
import { siteConfig } from '@/lib/config/site.config';
import { adminStats, farmers } from '@/lib/data/mock.data';
import { formatNairaCompact } from '@/lib/utils';
import ActiveUsersCard from './components/ActiveUsersCard';
import AppPageHeader from '@/components/AppPageHeader';
import OrderPipeline from './components/OrderPipeline';
import QualityFlagsPanel, { OpenFlagsCount } from './components/QualityFlagsPanel';

export const metadata: Metadata = { title: 'Operations' };

/** Ops home. Everything except Active users is sample data until orders go live. */
export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <AppPageHeader
        title="Operations"
        subtitle={`Today across ${siteConfig.name}: orders, quality, farmers and money`}
      />

      <AppNote tone="gold" icon={Info}>
        Only Active users and the waitlist are real today. Figures marked Sample, the order pipeline
        and the farmers below are made up for the review: don&apos;t report them.
      </AppNote>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <ActiveUsersCard />
        <AppStatCard icon={Package} label="Orders today" value={adminStats.ordersToday} sample />
        <AppStatCard icon={Flag} label="Quality flags" sample value={<OpenFlagsCount />} />
        <AppStatCard
          icon={TrendingUp}
          label="GMV this month"
          sample
          value={formatNairaCompact(adminStats.gmvMonthKobo)}
        />
      </div>

      <QualityFlagsPanel />

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-6">
        <section className="min-w-0 space-y-4">
          <AppSectionHeader
            title="Farmers (sample)"
            className="items-center"
            action={
              <AppButton
                variant="outline"
                size="sm"
                href="/admin/farmers?new=1"
                endIcon={<ArrowRight />}
              >
                Add applicant
              </AppButton>
            }
          />
          <AppList>
            {farmers.slice(0, 4).map((f) => (
              <li key={f.id}>
                <AppFarmerCard farmer={f} variant="row" />
              </li>
            ))}
          </AppList>
        </section>

        <section className="min-w-0 space-y-4">
          <AppSectionHeader
            title="Order pipeline (sample)"
            className="items-center"
            action={
              <AppButton variant="outline" size="sm" href="/admin/orders" endIcon={<ArrowRight />}>
                View all
              </AppButton>
            }
          />
          <OrderPipeline />
        </section>
      </div>
    </div>
  );
}
