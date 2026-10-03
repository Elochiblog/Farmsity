import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppOrderStepper from '@/components/AppOrderStepper';
import AppPageHeader from '@/components/AppPageHeader';
import AppStatusPill from '@/components/AppStatusPill';

export default async function OrderTrackingPage({ params }: PageProps<'/buyer/orders/[orderId]'>) {
  const { orderId } = await params;
  return (
    <div className="space-y-6">
      <AppPageHeader
        overline="Estimated arrival 9am – 11am"
        title={`#${orderId}`}
        badge={<AppStatusPill status="in_transit" />}
      />
      <AppCard title="Tracking">
        <AppOrderStepper current={2} />
      </AppCard>
      {/* Phase 3: Confirm receipt / Report an issue (item selector, issue type, photo upload) */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <AppButton size="lg">Confirm receipt</AppButton>
        <AppButton size="lg" variant="outline">
          Report an issue
        </AppButton>
      </div>
    </div>
  );
}
