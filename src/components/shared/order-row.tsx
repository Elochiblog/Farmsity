import Link from "next/link";
import { Package } from "lucide-react";
import { StatusBadge } from "./status-badge";
import { formatDate, formatNaira } from "@/lib/format";
import type { OrderSummary } from "@/types";

/** One order in an order-history list (buyer home, orders page). */
export function OrderRow({ order, href }: { order: OrderSummary; href?: string }) {
  return (
    <li className="relative flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-neutral-50 sm:gap-4 sm:px-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
        <Package className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="num b1-b">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0">
              #{order.id}
            </Link>
          ) : (
            `#${order.id}`
          )}
        </p>
        <p className="text-text-secondary f1-r">
          {order.itemsCount} items · {formatDate(order.placedAt)}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="num b1-b">{formatNaira(order.totalKobo)}</span>
        <StatusBadge status={order.status} />
      </div>
    </li>
  );
}

export function OrderList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="divide-y overflow-hidden rounded-card border bg-card shadow-card">{children}</ul>
  );
}
