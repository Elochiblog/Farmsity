import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, ChevronRight, LayoutList, Leaf, ReceiptText, User } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppDetailList, { type AppDetailItem } from '@/components/AppDetailList';
import AppPageHeader from '@/components/AppPageHeader';
import NotificationSettings from '@/app/(protected)/components/NotificationSettings';
import { getSession } from '@/lib/auth/session';
import { hasWhatsapp, siteConfig } from '@/lib/config/site.config';
import DeliveryWindowsCard from './components/DeliveryWindowsCard';

export const metadata: Metadata = { title: 'Settings' };

const MORE = [
  {
    title: 'Catalogue',
    href: '/admin/catalogue',
    icon: Leaf,
    hint: 'Produce, weekly prices and stock',
  },
  { title: 'Users', href: '/admin/users', icon: User, hint: 'Buyer and farmer accounts' },
  {
    title: 'Fees & pricing',
    href: '/admin/pricing',
    icon: ReceiptText,
    hint: 'Service fee, VAT, delivery and commission',
  },
];

/**
 * Ops platform settings. Delivery windows are the ones checkout uses (pricing is on Fees & pricing);
 * notifications are this admin's own alerts. Platform details come from site.config (read-only).
 */
export default async function SettingsPage() {
  const user = await getSession();
  const details: AppDetailItem[] = [
    ['Brand', siteConfig.name],
    ['Service area', siteConfig.launchCity],
    ['Order IDs', `${siteConfig.orderIdPrefix}-…`],
    ['Support email', siteConfig.support.email],
    ['Support WhatsApp', hasWhatsapp ? siteConfig.support.whatsapp : 'Not set up yet'],
  ];

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Settings"
        subtitle="Delivery windows, the catalogue and accounts, and the alerts the Ops team receives"
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-6">
          <DeliveryWindowsCard />
          <AppCard as="section" icon={LayoutList} title="Catalogue and accounts">
            <ul className="-mx-1 space-y-1">
              {MORE.map((m) => (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-muted"
                  >
                    <m.icon className="size-5 shrink-0 text-primary" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="b2-b block text-text">{m.title}</span>
                      <span className="f1-r block text-ts">{m.hint}</span>
                    </span>
                    <ChevronRight className="size-4 text-ts" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </AppCard>
        </div>

        <aside className="min-w-0 space-y-6">
          <NotificationSettings userId={user.id} kind="admin" />
          <AppCard as="section" icon={Building2} title="Platform">
            <AppDetailList items={details} />
          </AppCard>
        </aside>
      </div>
    </div>
  );
}
