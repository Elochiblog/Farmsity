import Image from 'next/image';
import Link from 'next/link';
import AppCard from '@/components/AppCard';
import type { ResolvedOrder } from '@/lib/data/mock.data';
import { cn, formatNaira } from '@/lib/utils';

/** The items in an order: photo, name, quantity × unit, line total (buyer tracking, Ops order view). */
export default function AppOrderItems({
  items,
  title = 'Order Items',
  productHref,
  className,
}: {
  items: ResolvedOrder['items'];
  title?: string;
  /** Link each item to its product page (buyers); plain text without it */
  productHref?: (productId: string) => string;
  className?: string;
}) {
  return (
    <AppCard as="section" padding="none" className={cn('overflow-hidden', className)}>
      <h2 className="b1-b border-b px-5 py-4 text-text sm:px-6">
        {title} <span className="num font-normal text-ts">({items.length})</span>
      </h2>
      <ul className="divide-y">
        {items.map(({ product, quantity, lineTotalKobo }) => {
          const name = product.localName ? `${product.name} (${product.localName})` : product.name;
          return (
            <li key={product.id} className="flex items-center gap-3 px-5 py-3.5 sm:gap-4 sm:px-6">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-primary-light">
                {product.image && (
                  <Image src={product.image} alt="" fill sizes="48px" className="object-cover" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                {productHref ? (
                  <Link
                    href={productHref(product.id)}
                    className="b2-b block truncate text-text hover:text-primary"
                  >
                    {name}
                  </Link>
                ) : (
                  <p className="b2-b truncate text-text">{name}</p>
                )}
                <p className="f1-r text-ts">
                  × <span className="num">{quantity}</span> {product.unit}
                </p>
              </div>
              <span className="num b1-b shrink-0 text-text">{formatNaira(lineTotalKobo)}</span>
            </li>
          );
        })}
      </ul>
    </AppCard>
  );
}
