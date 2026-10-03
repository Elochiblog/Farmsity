import Link from "next/link";
import { ArrowRight, Leaf, Package, Star, TrendingUp, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, SectionHeader, StatCard, VerifiedBadge } from "@/components/shared";
import {
  IncomingOrderCard,
  type IncomingOrder,
} from "@/features/farmer/components/incoming-order-card";
import { formatNaira, greeting } from "@/lib/format";

const incoming: IncomingOrder[] = [
  {
    id: "ORD-2841",
    item: "Roma Tomatoes",
    quantity: "8 kg",
    buyer: "Adaeze O.",
    due: "Tomorrow 7am",
    isNew: true,
  },
  {
    id: "ORD-2840",
    item: "Scotch Bonnet",
    quantity: "2 kg",
    buyer: "Mama Caro Catering",
    due: "Tomorrow 7am",
    isNew: true,
  },
  { id: "ORD-2838", item: "Roma Tomatoes", quantity: "12 kg", buyer: "Tunde B.", due: "Thu 7am" },
];

export default function FarmerDashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        overline={greeting()}
        title="Mama Toyin Adeyemi"
        badge={<VerifiedBadge />}
        actions={
          <Button asChild>
            <Link href="/farmer/earnings">
              View Earnings <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          tone="highlight"
          icon={TrendingUp}
          label="This Month"
          value={formatNaira(6_340_000)}
        />
        <StatCard icon={Package} label="Orders Today" value="5" />
        <StatCard icon={Wallet} label="Pending Payout" value={formatNaira(2_140_000)} />
        <StatCard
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
        <SectionHeader
          title="Incoming orders"
          action={
            <Button variant="outline" size="sm" asChild>
              <Link href="/farmer/orders">
                View all <ArrowRight />
              </Link>
            </Button>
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
