'use client';

import Link from 'next/link';
import { ChevronRight, CircleHelp, MessageCircle } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppLogoutButton from '@/components/AppLogoutButton';
import { whatsappUrl } from '@/lib/config/site.config';

const ROW =
  'b2-m flex items-center gap-3 rounded-xl px-3 py-3 text-text transition-colors hover:bg-muted';

/** Pricing explainer, WhatsApp support, and (phones, where there's no sidebar) Log out. */
export default function FarmerHelpCard() {
  return (
    <AppCard as="section" title="Help" padding="sm" className="shadow-none">
      <ul className="-mx-1 space-y-1">
        <li>
          <Link href="/farmer/pricing" className={ROW}>
            <CircleHelp className="size-5 text-primary" aria-hidden />
            <span className="flex-1">How pricing works</span>
            <ChevronRight className="size-4 text-ts" aria-hidden />
          </Link>
        </li>
        <li>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={ROW}>
            <MessageCircle className="size-5 text-primary" aria-hidden />
            <span className="flex-1">Message us on WhatsApp</span>
            <ChevronRight className="size-4 text-ts" aria-hidden />
          </a>
        </li>
        <li className="lg:hidden">
          <AppLogoutButton className="text-error hover:bg-error-light hover:text-error focus-visible:ring-error/30" />
        </li>
      </ul>
    </AppCard>
  );
}
