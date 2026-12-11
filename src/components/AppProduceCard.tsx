import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Plus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPrice from '@/components/AppPrice';
import AppRating from '@/components/AppRating';
import AppStockIndicator from '@/components/AppStockIndicator';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { farmLabel } from '@/lib/catalogue/produce';
import { cn } from '@/lib/utils';
import type { Farmer, Product } from '@/types/catalogue.types';

export interface AppProduceCardProps {
  product: Product;
  farmer?: Pick<Farmer, 'name' | 'location' | 'rating'>;
  href?: string;
  /**
   * app    → compact: farmer name + price + "+" button (buyer home)
   * public → farmer location + rating, no button (landing page)
   * browse → farmer location, rating row, price per unit + "Add" button
   * shop   → status line (`meta`), "farm · town", price per unit + round "+" (buyer Shop + home)
   */
  variant?: 'app' | 'public' | 'browse' | 'shop';
  /** shop: line above the name, e.g. "Grade A · harvest Tue" or "Picked Friday" */
  meta?: string;
  onAdd?: () => void;
  /** Above the fold (first row): load the photo straight away instead of lazily */
  eager?: boolean;
  className?: string;
}

/** Produce tile with trust signals (verified, farmer name, origin). */
export default function AppProduceCard({
  product,
  farmer,
  href,
  variant = 'app',
  onAdd,
  eager,
  meta,
  className,
}: AppProduceCardProps) {
  const title = product.localName ? `${product.name} (${product.localName})` : product.name;
  if (variant === 'shop') {
    const out = product.stock === 'out_of_stock';
    return (
      <article
        className={cn(
          'group relative flex flex-col overflow-hidden rounded-card border bg-white transition-shadow duration-300 hover:shadow-md',
          className,
        )}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-primary-light">
          {product.image ? (
            <Image
              src={product.image}
              alt={title}
              fill
              sizes="(min-width: 1280px) 280px, (min-width: 1024px) 22vw, 50vw"
              loading={eager ? 'eager' : undefined}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-primary/30">
              <Leaf className="size-10" aria-hidden />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 p-3.5 sm:p-4">
          {(meta || product.stock !== 'in_stock') && (
            <p
              className={cn(
                'f1-m',
                product.stock === 'in_stock'
                  ? 'text-primary'
                  : out
                    ? 'text-error'
                    : 'text-gold-dark',
              )}
            >
              {out ? 'Sold out this week' : product.stock === 'low_stock' ? 'Few left' : meta}
              {product.stock === 'low_stock' && meta ? ` · ${meta}` : ''}
            </p>
          )}
          <h3 className="b1-b leading-snug text-text">
            {href ? (
              <Link href={href} className="after:absolute after:inset-0 focus-visible:underline">
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>
          {farmer && <p className="f1-r line-clamp-1 text-ts">{farmLabel(farmer)}</p>}
          <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
            <AppPrice kobo={product.priceKobo} unit={product.unit} className="text-text" />
            <AppButton
              size="icon-sm"
              aria-label={`Add ${title} to basket`}
              onClick={onAdd}
              disabled={out}
              className="relative z-10 shrink-0 rounded-full"
            >
              <Plus strokeWidth={2.5} />
            </AppButton>
          </div>
        </div>
      </article>
    );
  }
  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-card border bg-surface shadow-xs transition-shadow duration-300 hover:shadow-md',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-primary-light">
        {product.image ? (
          <Image
            src={product.image}
            alt={title}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
            loading={eager ? 'eager' : undefined}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-primary/30">
            <Leaf className="size-10" aria-hidden />
          </div>
        )}
        <AppVerifiedPill overlay className="absolute top-2.5 left-2.5" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
        <AppStockIndicator status={product.stock} />
        <h3 className="b1-b leading-snug text-text">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 focus-visible:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {farmer && (
          <p className="f1-r line-clamp-2 text-ts">
            {farmer.name}
            {variant !== 'app' && ` · ${farmer.location.split(',')[0]}`}
          </p>
        )}
        {variant === 'browse' && farmer && (
          <AppRating value={farmer.rating} showStars className="mt-0.5 [&_svg]:size-3.5" />
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2 pt-2">
          <AppPrice kobo={product.priceKobo} unit={variant === 'app' ? undefined : product.unit} />
          {variant === 'public' && farmer ? (
            <AppRating
              value={farmer.rating}
              showStars
              className="[&_svg]:size-3 sm:[&_svg]:size-3.5"
            />
          ) : variant === 'browse' ? (
            <AppButton
              size="sm"
              aria-label={`Add ${title} to basket`}
              onClick={onAdd}
              disabled={product.stock === 'out_of_stock'}
              className="relative z-10"
            >
              Add
            </AppButton>
          ) : (
            <AppButton
              size="icon-sm"
              aria-label={`Add ${title} to basket`}
              onClick={onAdd}
              disabled={product.stock === 'out_of_stock'}
              className="relative z-10"
            >
              <Plus />
            </AppButton>
          )}
        </div>
      </div>
    </article>
  );
}
