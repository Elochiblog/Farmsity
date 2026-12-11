'use client';

import Link from 'next/link';
import {
  ChevronRight,
  MessageCircle,
  Receipt,
  RefreshCw,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppLogoutButton from '@/components/AppLogoutButton';
import { whatsappUrl } from '@/lib/config/site.config';

const ROW =
  'b2-m flex items-center gap-3 rounded-xl px-3 py-3 text-text transition-colors hover:bg-muted';

const LINKS: { title: string; href: string; icon: LucideIcon; business?: boolean }[] = [
  { title: 'Standing orders', href: '/buyer/standing-orders', icon: RefreshCw, business: true },
  { title: 'Order for a date', href: '/buyer/bulk-order', icon: ShoppingCart, business: true },
  { title: 'Billing and invoices', href: '/buyer/billing', icon: Receipt, business: true },
];

/**
 * Phones only (no top bar there): the tools the desktop top bar and avatar menu link to,
 * WhatsApp support, and Log out.
 */
export default function AccountLinksCard({ business }: { business: boolean }) {
  return (
    <AppCard as="section" title="More" padding="sm" className="shadow-none lg:hidden">
      <ul className="-mx-1 space-y-1">
        {LINKS.filter((l) => l.business === business).map(({ title, href, icon: Icon }) => (
          <li key={href}>
            <Link href={href} className={ROW}>
              <Icon className="size-5 text-primary" aria-hidden />
              <span className="flex-1">{title}</span>
              <ChevronRight className="size-4 text-ts" aria-hidden />
            </Link>
          </li>
        ))}
        <li>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={ROW}>
            <MessageCircle className="size-5 text-primary" aria-hidden />
            <span className="flex-1">Message us on WhatsApp</span>
            <ChevronRight className="size-4 text-ts" aria-hidden />
          </a>
        </li>
        <li>
          <AppLogoutButton className="text-error hover:bg-error-light hover:text-error focus-visible:ring-error/30" />
        </li>
      </ul>
    </AppCard>
  );
}
