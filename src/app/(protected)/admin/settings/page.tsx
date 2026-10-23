import type { Metadata } from 'next';
import { Building2 } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppDetailList, { type AppDetailItem } from '@/components/AppDetailList';
import AppPageHeader from '@/components/AppPageHeader';
import NotificationSettings from '@/app/(protected)/components/NotificationSettings';
import { getSession } from '@/lib/auth/session';
import { siteConfig } from '@/lib/config/site.config';
import DeliveryPricingCard from './components/DeliveryPricingCard';
import DeliveryWindowsCard from './components/DeliveryWindowsCard';

export const metadata: Metadata = { title: 'Settings' };

/**
 * Ops platform settings. Delivery windows + pricing drive the buyer basket and checkout;
 * notifications are this admin's own alerts. Platform details come from site.config (read-only).
 */
export default async function SettingsPage() {
  const user = await getSession();
  const details: AppDetailItem[] = [
    ['Brand', siteConfig.name],
    ['Service area', siteConfig.launchCity],
    ['Order IDs', `${siteConfig.orderIdPrefix}-…`],
    ['Support email', siteConfig.support.email],
    ['Support WhatsApp', siteConfig.support.whatsapp],
  ];

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Settings"
        badge={
          <p className="b2-r text-ts">
            Delivery windows and pricing for buyers, and the alerts the Ops team receives.
          </p>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-6">
          <DeliveryWindowsCard />
          <DeliveryPricingCard />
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
