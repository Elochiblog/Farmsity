'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useFarmerRequests } from '@/lib/farmer/useFarmerOrders';
import { cn } from '@/lib/utils';

/** Alerts bell: opens Orders, with a dot while order requests are waiting for an answer. */
export default function FarmerBell({ className }: { className?: string }) {
  const count = useFarmerRequests().fresh.length;
  return (
    <Link
      href="/farmer/orders"
      aria-label={count ? `${count} new order ${count === 1 ? 'request' : 'requests'}` : 'Orders'}
      className={cn(
        'relative size-11 shrink-0 items-center justify-center rounded-full text-ts transition-colors hover:bg-muted hover:text-text focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none',
        className,
      )}
    >
      <Bell className="size-6" aria-hidden />
      {count > 0 && (
        <span className="absolute top-2 right-2.5 size-2.5 rounded-full bg-gold ring-2 ring-background" />
      )}
    </Link>
  );
}
