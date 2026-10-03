import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/types";

const STATUS: Record<
  OrderStatus,
  { label: string; variant: "success" | "warning" | "info" | "error" | "neutral" }
> = {
  pending_payment: { label: "Pending payment", variant: "neutral" },
  confirmed: { label: "Confirmed", variant: "info" },
  farmer_accepted: { label: "Accepted", variant: "info" },
  picked_up: { label: "Picked up", variant: "warning" },
  in_transit: { label: "In transit", variant: "warning" },
  out_for_delivery: { label: "Out for delivery", variant: "warning" },
  delivered: { label: "Delivered", variant: "success" },
  flagged: { label: "Issue reported", variant: "error" },
  cancelled: { label: "Cancelled", variant: "neutral" },
};

export function StatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  const s = STATUS[status];
  return (
    <Badge variant={s.variant} caps className={className}>
      {s.label}
    </Badge>
  );
}
