import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OrderStatusStepper, PageHeader, StatusBadge } from "@/components/shared";

export default async function OrderTrackingPage({ params }: PageProps<"/buyer/orders/[orderId]">) {
  const { orderId } = await params;
  return (
    <div className="space-y-6">
      <PageHeader
        overline="Estimated arrival 9am – 11am"
        title={`#${orderId}`}
        badge={<StatusBadge status="in_transit" />}
      />
      <Card>
        <CardHeader>
          <CardTitle className="b1-b">Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <OrderStatusStepper current={2} />
        </CardContent>
      </Card>
      {/* Phase 3: Confirm receipt / Report an issue (item selector, issue type, photo upload) */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button size="lg">Confirm receipt</Button>
        <Button size="lg" variant="outline">
          Report an issue
        </Button>
      </div>
    </div>
  );
}
