import Link from "next/link";
import { Leaf, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VerifiedBadge } from "./verified-badge";
import { StockIndicator } from "./stock-indicator";
import { Price } from "./price";
import { Rating } from "./rating";
import { cn } from "@/lib/utils";
import type { Farmer, Product } from "@/types";

interface ProduceCardProps {
  product: Product;
  farmer?: Pick<Farmer, "name" | "location" | "rating">;
  href?: string;
  /** Marketing variant shows farmer location + rating, app variant shows add button */
  variant?: "app" | "marketing";
  onAdd?: () => void;
  className?: string;
}

/** Produce tile with trust signals (verified, farmer name, origin). */
export function ProduceCard({
  product,
  farmer,
  href,
  variant = "app",
  onAdd,
  className,
}: ProduceCardProps) {
  const title = product.localName ? `${product.name} (${product.localName})` : product.name;
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card border bg-card shadow-card",
        className,
      )}
    >
      <div className="relative aspect-[4/3] bg-primary-50">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- swap to next/image once the image CDN is configured
          <img src={product.imageUrl} alt={title} className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-primary-200">
            <Leaf className="size-10" aria-hidden />
          </div>
        )}
        <VerifiedBadge overlay className="absolute top-2.5 left-2.5" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
        <StockIndicator status={product.stock} />
        <h3 className="leading-snug b1-s">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 focus-visible:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {farmer && (
          <p className="text-text-secondary f1-r">
            {farmer.name}
            {variant === "marketing" && ` · ${farmer.location.split(",")[0]}`}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <Price
            kobo={product.priceKobo}
            unit={variant === "marketing" ? product.unit : undefined}
          />
          {variant === "marketing" && farmer ? (
            <Rating value={farmer.rating} />
          ) : (
            <Button
              size="icon-sm"
              aria-label={`Add ${title} to basket`}
              onClick={onAdd}
              className="relative z-10"
            >
              <Plus />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
