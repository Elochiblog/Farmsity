import { Bell, CircleCheck, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/shared";
import { cn } from "@/lib/utils";

export interface IncomingOrder {
  id: string;
  item: string;
  quantity: string;
  buyer: string;
  due: string;
  isNew?: boolean;
}

/** Incoming order with Accept action — farmer dashboard + My Orders. */
export function IncomingOrderCard({ order }: { order: IncomingOrder }) {
  return (
    <article
      className={cn(
        "flex flex-col gap-3 rounded-card border p-4 sm:flex-row sm:items-center",
        order.isNew
          ? "border-primary/20 bg-surface bg-linear-to-r from-primary-light to-primary-light"
          : "bg-surface",
      )}
    >
      <IconTile
        icon={order.isNew ? Bell : CircleCheck}
        tone={order.isNew ? "solid" : "neutral"}
        size="sm"
      />
      <div className="min-w-0 flex-1">
        <p className="b1-b flex flex-wrap items-center gap-2">
          {order.item} — {order.quantity}
          {order.isNew && (
            <Badge variant="secondary" caps>
              New
            </Badge>
          )}
        </p>
        <p className="f1-r text-ts">
          From {order.buyer} · {order.id}
        </p>
      </div>
      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
        <span className="f1-m inline-flex items-center gap-1 text-ts">
          <Clock className="size-3.5" aria-hidden /> {order.due}
        </span>
        {order.isNew && (
          <Button size="sm">
            <CircleCheck /> Accept
          </Button>
        )}
      </div>
    </article>
  );
}
