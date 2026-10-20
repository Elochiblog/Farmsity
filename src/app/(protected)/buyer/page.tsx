import {
  ArrowRight,
  Box,
  CalendarDays,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Truck,
  Zap,
} from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import AppOrderList from '@/components/AppOrderList';
import AppOrderRow from '@/components/AppOrderRow';
import AppPageHeader from '@/components/AppPageHeader';
import AppProfileName from '@/components/AppProfileName';
import AppOrdersTable from '@/components/AppOrdersTable';
import AppPill from '@/components/AppPill';
import AppPlanPill from '@/components/AppPlanPill';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import { getSession, isBusiness } from '@/lib/auth/session';
import {
  businessOrders,
  businessQuickReorder,
  buyerOrders,
  buyerStats,
  farmerById,
  products,
} from '@/lib/data/mock.data';
import { formatNaira, greeting } from '@/lib/utils';
import FreshTodayGrid from './components/FreshTodayGrid';
import QuickReorderGrid from './components/QuickReorderGrid';
import { StandingOrderBanner, StandingOrdersStat } from './components/StandingOrdersOverview';

export default async function BuyerHomePage() {
  const user = await getSession();
  const business = isBusiness(user);
  const stats = buyerStats();
  const nextOrder = business ? businessOrders[0] : buyerOrders[0];

  return (
    <div className="space-y-8">
      <AppPageHeader
        overline={business ? 'Welcome back' : greeting()}
        title={
          <AppProfileName
            userId={user.id}
            fallback={(business ? user.businessName : user.name) ?? ''}
            business={business}
          />
        }
        badge={
          business ? <AppPlanPill userId={user.id} fallback={user.plan ?? 'starter'} /> : undefined
        }
        actions={
          // Account type is fixed at sign-up (shown as the sidebar badge), so there's no switch here
          business ? (
            <>
              <AppButton
                variant="secondary"
                href="/buyer/standing-orders"
                startIcon={<RefreshCw />}
              >
                Standing Orders
              </AppButton>
              <AppButton href="/buyer/bulk-order" startIcon={<Zap />}>
                Place Bulk Order
              </AppButton>
            </>
          ) : (
            <AppButton href="/buyer/browse" startIcon={<Sparkles />}>
              Quick Shop
            </AppButton>
          )
        }
      />

      {/* KPIs — business accounts see a denser 4-up row */}
      {business ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <AppStatCard
            tone="highlight"
            icon={TrendingUp}
            label="This Month"
            value={formatNaira(28_400_000)}
          />
          <AppStatCard icon={Box} label="Orders" value="28" />
          <StandingOrdersStat userId={user.id} />
          <AppStatCard icon={CalendarDays} label="Next Delivery" value="Tomorrow" />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <AppStatCard icon={Box} label="Total Orders" value={stats.ordersPlaced} />
          <AppStatCard icon={ArrowRight} label="This Month" value={formatNaira(1_840_000)} />
          <AppStatCard
            tone="highlight"
            icon={Sparkles}
            label="Farmers Supported"
            value={stats.farmersSupported}
            className="col-span-2 lg:col-span-1"
          />
        </div>
      )}

      <AppCalloutBanner
        icon={Truck}
        title={business ? 'Next delivery confirmed' : 'Order on the way'}
        description={
          business
            ? `#${nextOrder.id} · Tomorrow, 5am – 7am`
            : '#FMS-00842 · Estimated arrival: 9am – 11am'
        }
        action={
          <AppButton href={`/buyer/orders/${nextOrder.id}`} endIcon={<ArrowRight />}>
            Track
          </AppButton>
        }
      />

      {business ? (
        <StandingOrderBanner userId={user.id} fallbackPlan={user.plan ?? 'starter'} />
      ) : (
        <AppCalloutBanner
          tone="dark"
          eyebrow={
            <AppPill tone="gold" caps icon={<Sparkles />}>
              AI Planner
            </AppPill>
          }
          title="Plan your week in 30 seconds"
          description="Type a recipe or meal occasion and Farmsity builds your shopping list from verified farmers."
          action={
            <AppButton variant="gold" size="lg" href="/buyer/planner" endIcon={<ArrowRight />}>
              Try Planner
            </AppButton>
          }
        />
      )}

      {business ? (
        <>
          <section className="space-y-4">
            <AppSectionHeader
              eyebrow="Recent orders"
              action={
                <AppButton
                  variant="outline"
                  size="sm"
                  href="/buyer/orders"
                  endIcon={<ArrowRight />}
                >
                  View all
                </AppButton>
              }
            />
            <AppOrdersTable
              caption="Recent orders"
              orders={businessOrders.slice(0, 3)}
              hrefFor={(o) => `/buyer/orders/${o.id}`}
            />
          </section>

          <section className="space-y-4">
            <AppSectionHeader eyebrow="Quick reorder" />
            <QuickReorderGrid lines={businessQuickReorder} />
          </section>
        </>
      ) : (
        <>
          <section className="space-y-4">
            <AppSectionHeader
              eyebrow="Fresh today"
              action={
                <AppButton
                  variant="outline"
                  size="sm"
                  href="/buyer/browse"
                  endIcon={<ArrowRight />}
                >
                  See all
                </AppButton>
              }
            />
            <FreshTodayGrid
              items={products
                .slice(0, 4)
                .map((p) => ({ product: p, farmer: farmerById(p.farmerId) }))}
            />
          </section>

          <section className="space-y-4">
            <AppSectionHeader
              eyebrow="Order history"
              action={
                <AppButton
                  variant="outline"
                  size="sm"
                  href="/buyer/orders"
                  endIcon={<ArrowRight />}
                >
                  View all
                </AppButton>
              }
            />
            <AppOrderList>
              {buyerOrders.map((o) => (
                <AppOrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
              ))}
            </AppOrderList>
          </section>
        </>
      )}
    </div>
  );
}
