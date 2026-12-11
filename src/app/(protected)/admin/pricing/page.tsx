import type { Metadata } from 'next';
import { Info, Sprout, Truck, Users } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppDetailList, { type AppDetailItem } from '@/components/AppDetailList';
import AppNote from '@/components/AppNote';
import { DELIVERY_ZONES, HOME_MIN_BASKET_KOBO } from '@/lib/delivery/zones';
import { COMMISSION_LABEL, FARM_GATE_RATE_LABEL } from '@/lib/farmer/money';
import { BULK_KG, BULK_SURCHARGE_KOBO, SERVICE_FEE_LABEL, VAT_LABEL } from '@/lib/orders/pricing';
import { formatNaira } from '@/lib/utils';
import AppPageHeader from '@/components/AppPageHeader';
import DeliveryPricingCard from '../settings/components/DeliveryPricingCard';

export const metadata: Metadata = { title: 'Fees & pricing' };

/**
 * What buyers and farmers pay, in one place. Household delivery is set here (the basket and
 * checkout read it); the other rates live in code until GET/PATCH /admin/pricing exists.
 */
export default function PricingPage() {
  const buyerFees: AppDetailItem[] = [
    ['Service fee', `${SERVICE_FEE_LABEL} of produce`],
    ['VAT', `${VAT_LABEL} on service fee and delivery`],
    ['Bulk delivery', `${formatNaira(BULK_SURCHARGE_KOBO)} over ${BULK_KG} kg (second van)`],
    ['Household minimum basket', formatNaira(HOME_MIN_BASKET_KOBO)],
  ];
  const farmerFees: AppDetailItem[] = [
    ['Commission', `${COMMISSION_LABEL} of each order`],
    ['Farm-gate collection', FARM_GATE_RATE_LABEL],
    ['Payout', 'Within 24 hours of the kitchen confirming, no fees'],
  ];
  const zones: AppDetailItem[] = DELIVERY_ZONES.map((z) => [
    `${z.name} · ${z.hours}`,
    formatNaira(z.feeKobo),
  ]);

  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Fees & pricing"
        subtitle="What buyers pay on top of produce, and what farmers pay"
      />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <AppCard as="section" icon={Users} title="Buyer fees">
            <AppDetailList items={buyerFees} numeric />
          </AppCard>
          <AppCard as="section" icon={Truck} title="Business delivery by zone">
            <AppDetailList items={zones} numeric />
            <p className="f1-r mt-4 text-ts">Flat fee per delivery, whatever the order size.</p>
          </AppCard>
        </div>
        <div className="min-w-0 space-y-6">
          <DeliveryPricingCard />
          <AppCard as="section" icon={Sprout} title="Farmer fees">
            <AppDetailList items={farmerFees} />
          </AppCard>
          <AppNote tone="cream" icon={Info}>
            Service fee, VAT, zone and farmer rates change with an engineering release until pricing
            moves to the API. Farm prices themselves are set weekly in the catalogue.
          </AppNote>
        </div>
      </div>
    </div>
  );
}
