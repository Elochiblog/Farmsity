'use client';

import { Bell } from 'lucide-react';
import AppCard from '@/components/AppCard';
import { useToast } from '@/components/ToastProvider';
import { Switch } from '@/components/ui/switch';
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
    id: 'planner',
    label: 'Weekly planner reminder',
    hint: 'A Sunday nudge to plan next week',
    default: false,
  },
  {
    id: 'promos',
    label: 'Offers & promotions',
    hint: 'Occasional deals, never more than weekly',
    default: false,
  },
];

/** On-page notification toggles; each change saves straight away (WhatsApp & SMS). */
export default function NotificationSettings({
  userId,
  kind,
}: {
  userId: string;
  kind: 'household' | 'business' | 'farmer';
}) {
  const saved = useProfileEdit(userId)?.notifications;
  const saveEdit = useProfileEdits((s) => s.saveEdit);
  const { showSuccess } = useToast();
  const prefs =
    kind === 'farmer' ? FARMER : [...COMMON, ...(kind === 'business' ? BUSINESS : HOUSEHOLD)];

  return (
    <AppCard
      as="section"
      aria-labelledby="notifications-heading"
      title={
        <span id="notifications-heading" className="flex items-center gap-2">
          <Bell className="size-5 text-primary" aria-hidden /> Notifications
        </span>
      }
    >
      <ul className="-my-1 divide-y">
        {prefs.map((p) => {
          const on = p.locked || (saved?.[p.id] ?? p.default);
          return (
            <li key={p.id}>
              <label
                className={`flex items-center justify-between gap-4 py-3 ${p.locked ? '' : 'cursor-pointer'}`}
              >
                <span className="min-w-0">
                  <span className="b2-b block text-text">{p.label}</span>
                  <span className="f1-r block text-ts">{p.hint}</span>
                </span>
                <Switch
                  checked={on}
                  disabled={p.locked}
                  aria-label={p.label}
                  onCheckedChange={(v) => {
                    // TODO(Phase 3): PATCH /me/notification-preferences
                    saveEdit(userId, { notifications: { ...saved, [p.id]: v } });
                    showSuccess(`${p.label} ${v ? 'on' : 'off'}`);
                  }}
                />
              </label>
            </li>
          );
        })}
      </ul>
      <p className="f1-r mt-3 text-ts">Sent by WhatsApp and SMS to your login number.</p>
    </AppCard>
  );
}
