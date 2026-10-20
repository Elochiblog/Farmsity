import type { Metadata } from 'next';
import { ArrowRight, Package, Star, TrendingUp, Wallet } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppProfileAvatar from '@/components/AppProfileAvatar';
import AppProfileName from '@/components/AppProfileName';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import { getSession } from '@/lib/auth/session';
import {
  farmerById,
  farmerMonthSummary as month,
  farmerPayouts,
  products,
} from '@/lib/data/mock.data';
import { formatNaira, greeting } from '@/lib/utils';
import FarmerVerifiedPill from './components/FarmerVerifiedPill';
import IncomingOrders, { NewOrdersPill } from './components/IncomingOrders';
import PayoutList from './components/PayoutList';
import ProduceAvailability from './components/ProduceAvailability';

export const metadata: Metadata = { title: 'Farmer dashboard' };

const FARMER_ID = 'f_1'; // the demo farmer behind the signed-in farmer account

export default async function FarmerDashboardPage() {
  const user = await getSession();
  const farmer = farmerById(FARMER_ID)!;
  const listings = products.filter((p) => p.farmerId === FARMER_ID);
  const pending = farmerPayouts.filter((p) => p.status === 'processing');

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <AppProfileAvatar
            userId={user.id}
            fallback={farmer.name}
            src={farmer.avatar}
            size="lg"
            shape="rounded"
          />
          <div className="min-w-0 space-y-1">
            <p className="b2-r text-ts">{greeting()}</p>
            <h1 className="h3-b break-words text-text">
              <AppProfileName userId={user.id} fallback={farmer.name} />
            </h1>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <FarmerVerifiedPill userId={user.id} fallback={farmer.verified} />
              <NewOrdersPill />
            </div>
          </div>
        </div>
        <AppButton
          href="/farmer/earnings"
          endIcon={<ArrowRight />}
          className="self-start sm:self-center"
        >
          View Earnings
        </AppButton>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AppStatCard
          tone="highlight"
          icon={TrendingUp}
          label="This Month"
          value={formatNaira(month.earningsKobo)}
        />
        <AppStatCard icon={Package} label="Orders Today" value={month.ordersToday} />
        <AppStatCard icon={Wallet} label="Pending Payout" value={formatNaira(month.pendingKobo)} />
        <AppStatCard
          icon={Star}
          label="Avg Rating"
          value={
            <span className="inline-flex items-center gap-1">
              {month.rating} <Star className="size-5 fill-gold text-gold" aria-label="stars" />
            </span>
          }
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-8">
          <section className="space-y-4">
            <AppSectionHeader
              title="Incoming Orders"
              action={
                <AppButton
                  variant="outline"
                  size="sm"
                  href="/farmer/orders"
                  endIcon={<ArrowRight />}
                >
                  View all
                </AppButton>
              }
            />
            <IncomingOrders />
          </section>

          <section className="space-y-4">
            <AppSectionHeader
              title="Produce Availability"
              description="Switch off anything you can't harvest this week."
            />
            <ProduceAvailability products={listings} />
          </section>
        </div>

        <aside className="min-w-0 space-y-6 lg:sticky lg:top-22">
          <section
            aria-labelledby="payments"
            className="rounded-card border bg-surface p-5 shadow-xs sm:p-6"
          >
            <h2 id="payments" className="b1-b text-text">
              Payments
            </h2>
            <PayoutList payouts={farmerPayouts.slice(0, 2)} className="mt-2" />
            <AppButton
              variant="secondary"
              fullWidth
              href="/farmer/earnings"
              endIcon={<ArrowRight />}
              className="mt-4"
            >
              View Full Earnings
            </AppButton>
          </section>

          <section
            aria-labelledby="month"
            className="rounded-card border border-primary/20 bg-primary-light p-5 sm:p-6"
          >
            <h2 id="month" className="b1-b text-text">
              {month.label}
            </h2>
            <dl className="mt-4 space-y-3">
              {[
                ['Orders fulfilled', month.ordersFulfilled],
                ['Total earnings', formatNaira(month.earningsKobo)],
                ['Pending payout', formatNaira(pending.reduce((s, p) => s + p.amountKobo, 0))],
                ['Avg rating this month', `${month.rating} ★`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="b2-r text-ts">{label}</dt>
                  <dd className="num b2-b text-text">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}
