'use client';

import { Bell } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppSwitchRow from '@/components/AppSwitchRow';
import { useToast } from '@/components/ToastProvider';
import { useProfileEdit, useProfileEdits } from '@/lib/profile/useProfileEdits';

interface Pref {
  id: string;
  label: string;
  hint: string;
  default: boolean;
  /** Can't be turned off (delivery-critical) */
  locked?: boolean;
}

const COMMON: Pref[] = [
  {
    id: 'orders',
    label: 'Order confirmation',
    hint: 'When an order is placed · always on',
    default: true,
    locked: true,
  },
  {
    id: 'dispatch',
    label: 'Dispatch alerts',
    hint: 'When your order leaves the farm',
    default: true,
  },
  {
    id: 'produce',
    label: 'New produce alerts',
    hint: 'When new seasonal items are available',
    default: false,
  },
];
const BUSINESS: Pref[] = [
  {
    id: 'standing',
    label: 'Standing order reminders',
    hint: '24hrs before each scheduled delivery',
    default: true,
  },
  {
    id: 'billing',
    label: 'Billing reminders',
    hint: '7 days before an invoice is due',
    default: false,
  },
];
const FARMER: Pref[] = [
  {
    id: 'orders',
    label: 'New order alerts',
    hint: 'As soon as a buyer orders · always on',
    default: true,
    locked: true,
  },
  {
    id: 'harvest',
    label: 'Harvest reminders',
    hint: 'The evening before each pickup',
    default: true,
  },
  { id: 'payouts', label: 'Payout alerts', hint: 'When money is sent to your bank', default: true },
  { id: 'quality', label: 'Quality feedback', hint: 'Buyer ratings and any issues', default: true },
  {
    id: 'prices',
    label: 'Market price updates',
    hint: 'Weekly Lagos price guide for your crops',
    default: false,
  },
];
const HOUSEHOLD: Pref[] = [
  {
    id: 'basket-reminder',
    label: 'Weekly basket reminder',
    hint: 'A nudge the day before the cut-off to check your basket',
    default: false,
  },
  {
    id: 'promos',
    label: 'Offers & promotions',
    hint: 'Occasional deals, never more than weekly',
    default: false,
  },
];

const ADMIN: Pref[] = [
  {
    id: 'flags',
    label: 'New quality flags',
    hint: 'The moment a buyer reports an issue · always on',
    default: true,
    locked: true,
  },
  {
    id: 'applications',
    label: 'New farmer applications',
    hint: 'When a farmer signs up or is added to the pipeline',
    default: true,
  },
  {
    id: 'large-orders',
    label: 'Large orders',
    hint: 'Business orders over ₦100,000',
    default: true,
  },
  {
    id: 'daily-summary',
    label: 'Daily ops summary',
    hint: 'Orders, deliveries and open flags at 7pm',
    default: false,
  },
];

const PREFS = {
  farmer: FARMER,
  admin: ADMIN,
  business: [...COMMON, ...BUSINESS],
  household: [...COMMON, ...HOUSEHOLD],
};

/** On-page notification toggles; each change saves straight away (WhatsApp & SMS). */
export default function NotificationSettings({
  userId,
  kind,
}: {
  userId: string;
  kind: keyof typeof PREFS;
}) {
  const saved = useProfileEdit(userId)?.notifications;
  const saveEdit = useProfileEdits((s) => s.saveEdit);
  const { showSuccess } = useToast();
  const prefs = PREFS[kind];

  return (
    <AppCard as="section" icon={Bell} title="Notifications">
      <ul className="-my-1 divide-y">
        {prefs.map((p) => {
          const on = p.locked || (saved?.[p.id] ?? p.default);
          return (
            <li key={p.id}>
              <AppSwitchRow
                label={p.label}
                hint={p.hint}
                checked={on}
                disabled={p.locked}
                onCheckedChange={(v) => {
                  // TODO(Phase 3): PATCH /me/notification-preferences
                  saveEdit(userId, { notifications: { ...saved, [p.id]: v } });
                  showSuccess(`${p.label} ${v ? 'on' : 'off'}`);
                }}
              />
            </li>
          );
        })}
      </ul>
      <p className="f1-r mt-3 text-ts">Sent by WhatsApp and SMS to your login number.</p>
    </AppCard>
  );
}
