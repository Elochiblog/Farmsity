import { cn } from "@/lib/utils";
import type { StockStatus } from "@/types";

const MAP: Record<StockStatus, { label: string; dot: string; text: string }> = {
  in_stock: { label: "In Stock", dot: "bg-leaf", text: "text-leaf-dark" },
  low_stock: { label: "Low Stock", dot: "bg-gold", text: "text-gold-dark" },
  out_of_stock: { label: "Out of Stock", dot: "bg-neutral-400", text: "text-text-muted" },
};

export function StockIndicator({ status, className }: { status: StockStatus; className?: string }) {
  const s = MAP[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 f1-s", s.text, className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}
