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
import AppPill from '@/components/AppPill';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import { getSession, isVendor } from '@/lib/auth/session';
import { buyerOrders, buyerStats, farmerById, products } from '@/lib/data/mock.data';
import { formatNaira, greeting } from '@/lib/utils';
import AccountTypeSwitch from './components/AccountTypeSwitch';
import FreshTodayGrid from './components/FreshTodayGrid';

export default async function BuyerHomePage() {
  const user = await getSession();
  const vendor = isVendor(user);
  const stats = buyerStats();

  return (
    <div className="space-y-8">
      <AppPageHeader
        overline={vendor ? 'Welcome back' : greeting()}
        title={vendor ? user.businessName : user.name}
        badge={
          vendor ? (
            <AppPill tone="gold" caps>
              Premium plan
            </AppPill>
          ) : undefined
        }
        actions={
          <>
            <AccountTypeSwitch value={user.accountType ?? 'household'} />
            {vendor ? (
              <AppButton href="/buyer/bulk-order" startIcon={<Zap />}>
                Place Bulk Order
              </AppButton>
            ) : (
              <AppButton href="/buyer/browse" startIcon={<Sparkles />}>
                Quick Shop
              </AppButton>
            )}
          </>
        }
      />

      {/* KPIs — vendor sees a denser 4-up row */}
      {vendor ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <AppStatCard
            tone="highlight"
            icon={TrendingUp}
            label="This Month"
            value={formatNaira(28_400_000)}
          />
          <AppStatCard icon={Box} label="Orders" value="28" />
          <AppStatCard icon={RefreshCw} label="Standing Orders" value="4" />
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
        title="Order on the way"
        description="#FMS-00842 · Estimated arrival: 9am – 11am"
        action={
          <AppButton href="/buyer/orders/FMS-00842" endIcon={<ArrowRight />}>
            Track
          </AppButton>
        }
      />

      {vendor ? (
        <AppCalloutBanner
          icon={RefreshCw}
          tone="warm"
          title="Standing order active · Every Tuesday & Friday"
          description="12 kg Roma Tomatoes · 6 bunches Spring Onions · 4 kg Scotch Bonnet · Next: Tuesday 5am"
          action={
            <AppButton variant="secondary" href="/buyer/standing-orders" endIcon={<ArrowRight />}>
              Manage
            </AppButton>
          }
        />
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

      <section className="space-y-4">
        <AppSectionHeader
          eyebrow="Fresh today"
          action={
            <AppButton variant="outline" size="sm" href="/buyer/browse" endIcon={<ArrowRight />}>
              See all
            </AppButton>
          }
        />
        <FreshTodayGrid
          items={products.slice(0, 4).map((p) => ({ product: p, farmer: farmerById(p.farmerId) }))}
        />
      </section>

      <section className="space-y-4">
        <AppSectionHeader
          eyebrow="Order history"
          action={
            <AppButton variant="outline" size="sm" href="/buyer/orders" endIcon={<ArrowRight />}>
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
    </div>
  );
}
