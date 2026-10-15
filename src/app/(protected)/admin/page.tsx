import { Flag, Package, TrendingUp, TriangleAlert, Users } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppPageHeader from '@/components/AppPageHeader';
import AppPill from '@/components/AppPill';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import { farmers } from '@/lib/data/mock.data';
import { formatNairaCompact } from '@/lib/utils';

const pipeline = [
  { label: 'Pending Harvest', value: 14, className: 'text-gold' },
  { label: 'In Transit', value: 8, className: 'text-primary' },
  { label: 'Delivered Today', value: 23, className: 'text-secondary' },
  { label: 'Issues', value: 2, className: 'text-error' },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <AppPageHeader overline="Farmsity Ops · Internal" title="Admin Dashboard" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AppStatCard tone="highlight" icon={Users} label="Active Users" value="3,812" />
        <AppStatCard icon={Package} label="Orders Today" value="47" />
        <AppStatCard icon={Flag} label="Quality Flags" value="2" />
        <AppStatCard
          icon={TrendingUp}
          label="GMV This Month"
          value={formatNairaCompact(2_460_000_000)}
        />
      </div>
      <AppCalloutBanner
        tone="alert"
        icon={TriangleAlert}
        title="Active quality flags"
        description="Biodun Fashola — Unripe plantain batch · Chinyere Nwosu — Pepper weight discrepancy"
        eyebrow={
          <AppPill tone="error" caps>
            2 pending
          </AppPill>
        }
        action={
          <AppButton variant="outline" href="/admin/quality-flags">
            Review flags
          </AppButton>
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <AppSectionHeader
            title="Farmers"
            action={
              <AppButton variant="outline" size="sm" href="/admin/farmers">
                Onboard new
              </AppButton>
            }
          />
          <div className="space-y-3">
            {farmers.slice(0, 4).map((f) => (
              <AppFarmerCard key={f.id} farmer={f} compact />
            ))}
          </div>
        </section>
        <section className="space-y-4">
          <AppSectionHeader title="Order pipeline" />
          <div className="grid grid-cols-2 gap-3">
            {pipeline.map((p) => (
              <div
                key={p.label}
                className="rounded-card border bg-surface p-5 text-center shadow-xs"
              >
                <p className={`num h2-b ${p.className}`}>{p.value}</p>
                <p className="b2-m text-ts">{p.label}</p>
              </div>
            ))}
          </div>
          {/* Phase 4: weekly order volume chart (Recharts) */}
        </section>
      </div>
    </div>
  );
}
