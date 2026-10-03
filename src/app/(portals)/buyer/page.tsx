import Link from "next/link";
import {
  ArrowRight,
  Box,
  CalendarDays,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Truck,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CalloutBanner,
  OrderList,
  OrderRow,
  PageHeader,
  SectionHeader,
  StatCard,
} from "@/components/shared";
import { AccountTypeSwitch } from "@/features/buyer/components/account-type-switch";
import { FreshTodayGrid } from "@/features/catalogue/components/fresh-today-grid";
import { getSession, isVendor } from "@/lib/auth/session";
import { formatNaira, greeting } from "@/lib/format";
import { buyerOrders, farmerById, products } from "@/mocks/data";

export default async function BuyerHomePage() {
  const user = await getSession();
  const vendor = isVendor(user);

  return (
    <div className="space-y-8">
      <PageHeader
        overline={vendor ? "Welcome back" : greeting()}
        title={vendor ? user.businessName : user.name}
        badge={
          vendor ? (
            <Badge variant="gold" caps>
              Premium plan
            </Badge>
          ) : undefined
        }
        actions={
          <>
            <AccountTypeSwitch value={user.accountType ?? "household"} />
            {vendor ? (
              <Button asChild>
                <Link href="/buyer/bulk-order">
                  <Zap /> Place Bulk Order
                </Link>
              </Button>
            ) : (
              <Button asChild>
                <Link href="/buyer/browse">
                  <Sparkles /> Quick Shop
                </Link>
              </Button>
            )}
          </>
        }
      />

      {/* KPIs — vendor sees a denser 4-up row */}
      <div
        className={
          vendor
            ? "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
            : "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        }
      >
        {vendor ? (
          <>
            <StatCard
              tone="highlight"
              icon={TrendingUp}
              label="This Month"
              value={formatNaira(28_400_000)}
            />
            <StatCard icon={Box} label="Orders" value="28" />
            <StatCard icon={RefreshCw} label="Standing Orders" value="4" />
            <StatCard icon={CalendarDays} label="Next Delivery" value="Tomorrow" />
          </>
        ) : (
          <>
            <StatCard icon={Box} label="Total Orders" value="14" />
            <StatCard icon={ArrowRight} label="This Month" value={formatNaira(1_840_000)} />
            <StatCard
              tone="highlight"
              icon={Sparkles}
              label="Farmers Supported"
              value="3"
              className="col-span-2 lg:col-span-1"
            />
          </>
        )}
      </div>

      <CalloutBanner
        icon={Truck}
        title="Order on the way"
        description="#FMS-00842 · Estimated arrival: 9am – 11am"
        action={
          <Button asChild>
            <Link href="/buyer/orders/FMS-00842">
              Track <ArrowRight />
            </Link>
          </Button>
        }
      />

      {vendor ? (
        <CalloutBanner
          icon={RefreshCw}
          tone="warm"
          title="Standing order active · Every Tuesday & Friday"
          description="12 kg Roma Tomatoes · 6 bunches Spring Onions · 4 kg Scotch Bonnet · Next: Tuesday 5am"
          action={
            <Button variant="secondary" asChild>
              <Link href="/buyer/standing-orders">
                Manage <ArrowRight />
              </Link>
            </Button>
          }
        />
      ) : (
        <CalloutBanner
          tone="dark"
          eyebrow={
            <Badge variant="gold" caps>
              <Sparkles /> AI Planner
            </Badge>
          }
          title="Plan your week in 30 seconds"
          description="Type a recipe or meal occasion and Farmsity builds your shopping list from verified farmers."
          action={
            <Button variant="gold" size="lg" asChild>
              <Link href="/buyer/planner">
                Try Planner <ArrowRight />
              </Link>
            </Button>
          }
        />
      )}

      <section className="space-y-4">
        <SectionHeader
          eyebrow="Fresh today"
          action={
            <Button variant="outline" size="sm" asChild>
              <Link href="/buyer/browse">
                See all <ArrowRight />
              </Link>
            </Button>
          }
        />
        <FreshTodayGrid
          items={products.map((p) => ({ product: p, farmer: farmerById(p.farmerId) }))}
        />
      </section>

      <section className="space-y-4">
        <SectionHeader
          eyebrow="Order history"
          action={
            <Button variant="outline" size="sm" asChild>
              <Link href="/buyer/orders">
                View all <ArrowRight />
              </Link>
            </Button>
          }
        />
        <OrderList>
          {buyerOrders.map((o) => (
            <OrderRow key={o.id} order={o} href={`/buyer/orders/${o.id}`} />
          ))}
        </OrderList>
      </section>
    </div>
  );
}
