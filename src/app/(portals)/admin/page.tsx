import { Flag, Package, TrendingUp, TriangleAlert, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CalloutBanner,
  FarmerCard,
  PageHeader,
  SectionHeader,
  StatCard,
} from "@/components/shared";
import { formatNairaCompact } from "@/lib/format";
import { farmers } from "@/mocks/data";

const pipeline = [
  { label: "Pending Harvest", value: 14, className: "text-gold" },
  { label: "In Transit", value: 8, className: "text-primary" },
  { label: "Delivered Today", value: 23, className: "text-leaf" },
  { label: "Issues", value: 2, className: "text-error" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader overline="Farmsity Ops · Internal" title="Admin Dashboard" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard tone="highlight" icon={Users} label="Active Users" value="3,812" />
        <StatCard icon={Package} label="Orders Today" value="47" />
        <StatCard icon={Flag} label="Quality Flags" value="2" />
        <StatCard
          icon={TrendingUp}
          label="GMV This Month"
          value={formatNairaCompact(2_460_000_000)}
        />
      </div>
      <CalloutBanner
        tone="alert"
        icon={TriangleAlert}
        title="Active quality flags"
        description="Biodun Fashola — Unripe plantain batch · Chinyere Nwosu — Pepper weight discrepancy"
        eyebrow={
          <Badge variant="error" caps>
            2 pending
          </Badge>
        }
        action={<Button variant="outline">Review flags</Button>}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <SectionHeader
            title="Farmers"
            action={
              <Button variant="outline" size="sm">
                Onboard new
              </Button>
            }
          />
          <div className="space-y-3">
            {farmers.map((f) => (
              <FarmerCard key={f.id} farmer={f} compact />
            ))}
          </div>
        </section>
        <section className="space-y-4">
          <SectionHeader title="Order pipeline" />
          <div className="grid grid-cols-2 gap-3">
            {pipeline.map((p) => (
              <div
                key={p.label}
                className="rounded-card border bg-card p-5 text-center shadow-card"
              >
                <p className={`num h2-b ${p.className}`}>{p.value}</p>
                <p className="text-text-secondary b2-m">{p.label}</p>
              </div>
            ))}
          </div>
          {/* Phase 4: weekly order volume chart (Recharts, brand chart tokens) */}
        </section>
      </div>
    </div>
  );
}
