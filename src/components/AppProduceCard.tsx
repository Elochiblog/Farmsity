import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Plus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPrice from '@/components/AppPrice';
import AppRating from '@/components/AppRating';
import AppStockIndicator from '@/components/AppStockIndicator';
import AppVerifiedPill from '@/components/AppVerifiedPill';
import { cn } from '@/lib/utils';
import type { Farmer, Product } from '@/types/catalogue.types';

export interface AppProduceCardProps {
  product: Product;
  farmer?: Pick<Farmer, 'name' | 'location' | 'rating'>;
  href?: string;
  /** "public" shows farmer location + rating; "app" shows the add-to-basket button */
  variant?: 'app' | 'public';
  onAdd?: () => void;
  className?: string;
}

/** Produce tile with trust signals (verified, farmer name, origin). */
export default function AppProduceCard({
  product,
  farmer,
  href,
  variant = 'app',
  onAdd,
  className,
}: AppProduceCardProps) {
  const title = product.localName ? `${product.name} (${product.localName})` : product.name;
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
          <p className="f1-r truncate text-ts">
            {farmer.name}
            {variant === 'public' && ` · ${farmer.location.split(',')[0]}`}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-2">
          <AppPrice
            kobo={product.priceKobo}
            unit={variant === 'public' ? product.unit : undefined}
          />
          {variant === 'public' && farmer ? (
            <AppRating
              value={farmer.rating}
              showStars
              className="[&_svg]:size-3 sm:[&_svg]:size-3.5"
            />
          ) : (
            <AppButton
              size="icon-sm"
              aria-label={`Add ${title} to basket`}
              onClick={onAdd}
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
