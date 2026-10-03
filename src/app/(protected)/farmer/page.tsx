import { ArrowRight, Leaf, Package, Star, TrendingUp, Wallet } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPageHeader from '@/components/AppPageHeader';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { formatNaira, greeting } from '@/lib/utils';
import IncomingOrderCard, { type IncomingOrder } from './components/IncomingOrderCard';

const incoming: IncomingOrder[] = [
  {
    id: 'ORD-2841',
    item: 'Roma Tomatoes',
    quantity: '8 kg',
    buyer: 'Adaeze O.',
    due: 'Tomorrow 7am',
    isNew: true,
  },
  {
    id: 'ORD-2840',
    item: 'Scotch Bonnet',
    quantity: '2 kg',
    buyer: 'Mama Caro Catering',
    due: 'Tomorrow 7am',
    isNew: true,
  },
  { id: 'ORD-2838', item: 'Roma Tomatoes', quantity: '12 kg', buyer: 'Tunde B.', due: 'Thu 7am' },
];

export default function FarmerDashboardPage() {
  return (
    <div className="space-y-8">
      <AppPageHeader
        overline={greeting()}
        title="Mama Toyin Adeyemi"
        badge={<AppVerifiedPill />}
        actions={
          <AppButton href="/farmer/earnings" endIcon={<ArrowRight />}>
            View Earnings
          </AppButton>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AppStatCard
          tone="highlight"
          icon={TrendingUp}
          label="This Month"
          value={formatNaira(6_340_000)}
        />
        <AppStatCard icon={Package} label="Orders Today" value="5" />
        <AppStatCard icon={Wallet} label="Pending Payout" value={formatNaira(2_140_000)} />
        <AppStatCard
          icon={Leaf}
          label="Avg Rating"
          value={
            <span className="inline-flex items-center gap-1">
              4.9 <Star className="size-5 fill-gold text-gold" />
            </span>
          }
        />
      </div>
      <section className="space-y-4">
        <AppSectionHeader
          title="Incoming orders"
          action={
            <AppButton variant="outline" size="sm" href="/farmer/orders" endIcon={<ArrowRight />}>
              View all
            </AppButton>
          }
        />
        <div className="space-y-3">
          {incoming.map((o) => (
            <IncomingOrderCard key={o.id} order={o} />
          ))}
        </div>
      </section>
    </div>
  );
}
