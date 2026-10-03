"use client";

import { useState } from "react";
import { ArrowRight, Box, Leaf, Plus, Sprout, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AvailabilityToggle,
  CalloutBanner,
  ChoiceCard,
  EmptyState,
  FarmerCard,
  OrderList,
  OrderRow,
  OrderStatusStepper,
  ProduceCard,
  QuantityStepper,
  Rating,
  StatCard,
  StatusBadge,
  StockIndicator,
  VerifiedBadge,
} from "@/components/shared";
import { buyerOrders, farmers, products } from "@/mocks/data";
import { formatNaira } from "@/lib/format";

const swatches = [
  ["primary", "#1A6B3A"],
  ["primary-dark", "#14532D"],
  ["primary-light", "10% primary"],
  ["secondary", "#2E8B57"],
  ["secondary-light", "10% secondary"],
  ["cream", "#F0EDD8"],
  ["gold", "#C17F24"],
  ["gold-light", "10% gold"],
  ["soil", "#1A1A1A"],
  ["forest", "#1C2A1E"],
  ["text", "#1A1A1A"],
  ["ts", "#5B5D57"],
  ["disabled", "#A3A39B"],
  ["stroke", "#EBEAE5"],
  ["muted", "#F5F5F2"],
  ["background", "#FCFCFA"],
  ["success", "#1F8A4C"],
  ["warning", "#C17F24"],
  ["error", "#C4291C"],
  ["info", "#2563EB"],
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 border-t py-8">
      <h2 className="eyebrow text-primary">{title}</h2>
      {children}
    </section>
  );
}

/** Living component reference — dev/QA only. Remove or protect before launch. */
export default function DesignSystemPage() {
  const [qty, setQty] = useState(2);
  const [available, setAvailable] = useState(true);
  return (
    <div className="container-site max-w-6xl py-10">
      <h1 className="h2-b">Farmsity design system</h1>
      <p className="b1-r mt-2 text-ts">
        Tokens and reusable components. One typeface: Plus Jakarta Sans.
      </p>

      <Block title="Colour tokens">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
          {swatches.map(([name, hex]) => (
            <div key={name} className="space-y-1.5">
              <div
                className="h-14 rounded-xl border"
                style={{ background: `var(--color-${name})` }}
              />
              <p className="f1-b">{name}</p>
              <p className="num f2-r text-ts">{hex}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typography">
        <div className="space-y-2">
          <p className="h1-b">H1 Fresh produce</p>
          <p className="h2-b">H2 Built for everyone</p>
          <p className="h3-b">H3 Mama Caro Catering</p>
          <p className="h4-b">H4 How will you use Farmsity?</p>
          <p className="h5-b">H5 Plan your week in 30 seconds</p>
          <p className="h6-b">H6 Roma Tomatoes</p>
          <p className="b1-r">
            Body 1 — Your tomatoes come from Mama Toyin&apos;s farm in Abeokuta. Picked this
            morning.
          </p>
          <p className="b2-r text-ts">Body 2 secondary — 4 items · 10 Jul 2026</p>
          <p className="f1-m text-ts">Footer 1 muted — Lekki Phase 1</p>
          <p className="eyebrow text-primary">Eyebrow label</p>
          <p className="num h4-b">{formatNaira(1_840_000)} — tabular numbers</p>
        </div>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">
            View all <ArrowRight />
          </Button>
          <Button variant="gold">
            Try Planner <ArrowRight />
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="destructive">Dismiss</Button>
          <Button size="icon-sm" aria-label="Add">
            <Plus />
          </Button>
          <Button size="lg">Large CTA</Button>
          <Button disabled>Disabled</Button>
          <div className="rounded-btn-radius bg-primary p-2">
            <Button variant="inverse">Inverse</Button>
          </div>
        </div>
      </Block>

      <Block title="Badges, chips & indicators">
        <div className="flex flex-wrap items-center gap-3">
          <VerifiedBadge />
          <StatusBadge status="confirmed" />
          <StatusBadge status="in_transit" />
          <StatusBadge status="delivered" />
          <StatusBadge status="flagged" />
          <Badge variant="gold" caps>
            Premium plan
          </Badge>
          <Badge variant="secondary" caps>
            New
          </Badge>
          <Badge variant="neutral">Low</Badge>
          <StockIndicator status="in_stock" />
          <StockIndicator status="low_stock" />
          <Rating value={4.9} count={312} showStars />
        </div>
      </Block>

      <Block title="Inputs & controls">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input placeholder="e.g. Mama Caro Catering" />
          <div className="flex flex-wrap items-center gap-4">
            <QuantityStepper value={qty} onChange={setQty} unit="kg" />
            <AvailabilityToggle checked={available} onCheckedChange={setAvailable} />
          </div>
        </div>
      </Block>

      <Block title="Stat cards">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            tone="highlight"
            icon={Sprout}
            label="This Month"
            value={formatNaira(28_400_000)}
          />
          <StatCard icon={Box} label="Orders" value="28" />
          <StatCard icon={Leaf} label="Avg Rating" value="4.9" hint="From 312 orders" />
          <StatCard icon={Truck} label="Next Delivery" value="Tomorrow" />
        </div>
      </Block>

      <Block title="Banners">
        <div className="space-y-3">
          <CalloutBanner
            icon={Truck}
            title="Order on the way"
            description="#FMS-00842 · 9am – 11am"
            action={
              <Button>
                Track <ArrowRight />
              </Button>
            }
          />
          <CalloutBanner
            tone="dark"
            title="Plan your week in 30 seconds"
            description="AI planner"
            action={<Button variant="gold">Try Planner</Button>}
          />
        </div>
      </Block>

      <Block title="Cards">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProduceCard key={p.id} product={p} farmer={farmers.find((f) => f.id === p.farmerId)} />
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <FarmerCard farmer={farmers[0]} />
          <ChoiceCard
            href="#"
            icon={Leaf}
            title="Order Fresh Produce"
            description="For households and food businesses"
          />
        </div>
      </Block>

      <Block title="Lists, stepper, empty state">
        <OrderList>
          {buyerOrders.slice(0, 2).map((o) => (
            <OrderRow key={o.id} order={o} />
          ))}
        </OrderList>
        <div className="rounded-card border bg-surface p-5">
          <OrderStatusStepper current={2} />
        </div>
        <EmptyState
          title="Your basket is empty"
          description="Browse fresh produce from verified farmers."
          action={<Button>Browse produce</Button>}
        />
      </Block>
    </div>
  );
}
