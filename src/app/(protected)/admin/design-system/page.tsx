'use client';

import { useState } from 'react';
import { ArrowRight, Box, Home, Leaf, Plus, Sprout, Store, Truck } from 'lucide-react';
import AppAvailabilityToggle from '@/components/AppAvailabilityToggle';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import AppCard from '@/components/AppCard';
import AppChoiceCard from '@/components/AppChoiceCard';
import AppEmptyState from '@/components/AppEmptyState';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppOrderList from '@/components/AppOrderList';
import AppOrderRow from '@/components/AppOrderRow';
import AppOrderStepper from '@/components/AppOrderStepper';
import AppOtpInput from '@/components/AppOtpInput';
import AppPill from '@/components/AppPill';
import AppProduceCard from '@/components/AppProduceCard';
import AppQuantityStepper from '@/components/AppQuantityStepper';
import AppRating from '@/components/AppRating';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import AppStatCard from '@/components/AppStatCard';
import AppStatusPill from '@/components/AppStatusPill';
import AppStockIndicator from '@/components/AppStockIndicator';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { buyerOrders, farmers, products } from '@/lib/data/mock.data';
import { formatNaira } from '@/lib/utils';

const swatches = [
  ['primary', '#1A6B3A'],
  ['primary-dark', '#14532D'],
  ['primary-light', '10% primary'],
  ['secondary', '#2E8B57'],
  ['secondary-light', '10% secondary'],
  ['cream', '#F0EDD8'],
  ['gold', '#C17F24'],
  ['gold-light', '10% gold'],
  ['soil', '#1A1A1A'],
  ['forest', '#1C2A1E'],
  ['text', '#1A1A1A'],
  ['ts', '#5B5D57'],
  ['disabled', '#A3A39B'],
  ['stroke', '#EBEAE5'],
  ['muted', '#F5F5F2'],
  ['background', '#FCFCFA'],
  ['success', '#1F8A4C'],
  ['warning', '#C17F24'],
  ['error', '#C4291C'],
  ['info', '#2563EB'],
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 border-t py-8">
      <h2 className="eyebrow text-primary">{title}</h2>
      {children}
    </section>
  );
}

/** Living component reference (Admin → Design System). Remove from nav or protect before launch. */
export default function DesignSystemPage() {
  const [qty, setQty] = useState(2);
  const [available, setAvailable] = useState(true);
  const [view, setView] = useState<'household' | 'vendor'>('household');
  const [otp, setOtp] = useState('');
  const [modal, setModal] = useState(false);

  return (
    <div>
      <h1 className="h2-b">Farmsity design system</h1>
      <p className="b1-r mt-2 text-ts">
        Tokens and reusable App* components. One typeface: Plus Jakarta Sans.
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
          <p className="f1-m text-ts">Footer 1 — Lekki Phase 1</p>
          <p className="eyebrow text-primary">Eyebrow label</p>
          <p className="num h4-b">{formatNaira(1_840_000)} — tabular numbers</p>
        </div>
      </Block>

      <Block title="AppButton">
        <div className="flex flex-wrap items-center gap-3">
          <AppButton>Primary</AppButton>
          <AppButton variant="secondary">Secondary</AppButton>
          <AppButton variant="outline" endIcon={<ArrowRight />}>
            View all
          </AppButton>
          <AppButton variant="gold" endIcon={<ArrowRight />}>
            Try Planner
          </AppButton>
          <AppButton variant="ghost">Ghost</AppButton>
          <AppButton variant="link">Link</AppButton>
          <AppButton variant="danger">Dismiss</AppButton>
          <AppButton size="icon-sm" aria-label="Add">
            <Plus />
          </AppButton>
          <AppButton size="lg">Large CTA</AppButton>
          <AppButton loading>Saving</AppButton>
          <AppButton disabled>Disabled</AppButton>
          <div className="rounded-btn-radius bg-primary p-2">
            <AppButton variant="inverse">Inverse</AppButton>
          </div>
        </div>
      </Block>

      <Block title="AppPill · AppStatusPill · AppVerifiedPill · indicators">
        <div className="flex flex-wrap items-center gap-3">
          <AppVerifiedPill />
          <AppStatusPill status="confirmed" />
          <AppStatusPill status="in_transit" />
          <AppStatusPill status="delivered" />
          <AppStatusPill status="flagged" />
          <AppPill tone="gold" caps>
            Premium plan
          </AppPill>
          <AppPill tone="secondary" caps>
            New
          </AppPill>
          <AppPill tone="neutral">Low</AppPill>
          <AppStockIndicator status="in_stock" />
          <AppStockIndicator status="low_stock" />
          <AppRating value={4.9} count={312} showStars />
        </div>
      </Block>

      <Block title="Inputs & controls">
        <div className="grid gap-6 sm:grid-cols-2">
          <AppInput
            label="Business name"
            placeholder="e.g. Mama Caro Catering"
            hint="As registered with CAC"
          />
          <AppInput
            label="Phone number"
            startAddon="+234"
            placeholder="801 000 0000"
            error="Enter a valid Nigerian phone number"
          />
          <AppOtpInput value={otp} onChange={setOtp} />
          <div className="flex flex-wrap items-center gap-4">
            <AppQuantityStepper value={qty} onChange={setQty} unit="kg" />
            <AppAvailabilityToggle checked={available} onCheckedChange={setAvailable} />
            <AppSegmentedControl
              ariaLabel="Account view"
              value={view}
              onChange={setView}
              options={[
                { value: 'household', label: 'Household', icon: <Home /> },
                { value: 'vendor', label: 'Business', icon: <Store /> },
              ]}
            />
          </div>
        </div>
      </Block>

      <Block title="AppStatCard">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <AppStatCard
            tone="highlight"
            icon={Sprout}
            label="This Month"
            value={formatNaira(28_400_000)}
          />
          <AppStatCard icon={Box} label="Orders" value="28" />
          <AppStatCard icon={Leaf} label="Avg Rating" value="4.9" hint="From 312 orders" />
          <AppStatCard icon={Truck} label="Next Delivery" value="Tomorrow" />
        </div>
      </Block>

      <Block title="AppCalloutBanner">
        <div className="space-y-3">
          <AppCalloutBanner
            icon={Truck}
            title="Order on the way"
            description="#FMS-00842 · 9am – 11am"
            action={<AppButton endIcon={<ArrowRight />}>Track</AppButton>}
          />
          <AppCalloutBanner
            tone="dark"
            title="Plan your week in 30 seconds"
            description="AI planner"
            action={<AppButton variant="gold">Try Planner</AppButton>}
          />
        </div>
      </Block>

      <Block title="Cards">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {products.map((p) => (
            <AppProduceCard
              key={p.id}
              product={p}
              farmer={farmers.find((f) => f.id === p.farmerId)}
            />
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <AppFarmerCard farmer={farmers[0]} />
          <AppChoiceCard
            href="#"
            icon={Leaf}
            title="Order Fresh Produce"
            description="For households and food businesses"
          />
        </div>
        <AppCard
          title="AppCard with title"
          action={
            <AppButton size="sm" variant="outline">
              Action
            </AppButton>
          }
        >
          <p className="b2-r text-ts">Generic white surface for any grouped content.</p>
        </AppCard>
      </Block>

      <Block title="Lists, stepper, empty state, modal">
        <AppOrderList>
          {buyerOrders.slice(0, 2).map((o) => (
            <AppOrderRow key={o.id} order={o} />
          ))}
        </AppOrderList>
        <AppCard>
          <AppOrderStepper current={2} />
        </AppCard>
        <AppEmptyState
          title="Your basket is empty"
          description="Browse fresh produce from verified farmers."
          action={<AppButton onClick={() => setModal(true)}>Open AppModal</AppButton>}
        />
        <AppModal
          open={modal}
          onOpenChange={setModal}
          title="Resolve quality flag"
          description="Choose how to resolve this issue for the buyer."
          footer={
            <>
              <AppButton variant="outline" onClick={() => setModal(false)}>
                Cancel
              </AppButton>
              <AppButton onClick={() => setModal(false)}>Issue replacement</AppButton>
            </>
          }
        />
      </Block>
    </div>
  );
}
