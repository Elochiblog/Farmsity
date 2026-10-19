'use client';

import { useState } from 'react';
import { Bell, CreditCard, Landmark, Lock, Smartphone } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import AppSettingsRow from '@/components/AppSettingsRow';
import { useToast } from '@/components/ToastProvider';
import { Switch } from '@/components/ui/switch';
import { siteConfig } from '@/lib/config/site.config';

const NOTIFICATIONS = [
  {
    id: 'orders',
    label: 'Order updates',
    hint: 'Harvest, pickup and delivery — via WhatsApp & SMS',
  },
  {
    id: 'produce',
    label: 'New produce alerts',
    hint: 'When your favourite farmers list something new',
  },
  { id: 'planner', label: 'Weekly planner reminder', hint: 'A Sunday nudge to plan next week' },
  { id: 'promos', label: 'Offers & promotions', hint: 'Occasional deals — never more than weekly' },
] as const;
type NotificationId = (typeof NOTIFICATIONS)[number]['id'];

/** Notifications + Payment Methods rows, each opening its own dialog. */
export default function AccountSettings() {
  const [open, setOpen] = useState<'notifications' | 'payments' | null>(null);
  const [prefs, setPrefs] = useState<Record<NotificationId, boolean>>({
    orders: true,
    produce: true,
    planner: false,
    promos: false,
  });
  const [draft, setDraft] = useState(prefs);
  const { showSuccess } = useToast();

  return (
    <div className="space-y-3">
      <AppSettingsRow
        icon={Bell}
        title="Notifications"
        description="Order updates, new produce alerts"
        onClick={() => {
          setDraft(prefs);
          setOpen('notifications');
        }}
      />
      <AppSettingsRow
        icon={CreditCard}
        title="Payment Methods"
        description="Card, bank transfer, USSD"
        onClick={() => setOpen('payments')}
      />

      <AppModal
        open={open === 'notifications'}
        onOpenChange={(o) => !o && setOpen(null)}
        title="Notifications"
        description="Choose what we message you about."
        footer={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AppButton variant="outline" onClick={() => setOpen(null)}>
              Cancel
            </AppButton>
            <AppButton
              onClick={() => {
                // TODO(Phase 3): PATCH /me/notification-preferences
                setPrefs(draft);
                setOpen(null);
                showSuccess('Notification preferences saved');
              }}
            >
              Save
            </AppButton>
          </div>
        }
      >
        <ul className="divide-y">
          {NOTIFICATIONS.map((n) => (
            <li key={n.id}>
              <label className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
                <span>
                  <span className="b2-b block text-text">{n.label}</span>
                  <span className="f1-r block text-ts">{n.hint}</span>
                </span>
                <Switch
                  checked={draft[n.id]}
                  onCheckedChange={(v) => setDraft((d) => ({ ...d, [n.id]: v }))}
                  disabled={n.id === 'orders'}
                  aria-label={n.label}
                />
              </label>
            </li>
          ))}
        </ul>
        <p className="f1-r text-ts">Order updates are always on so you never miss a delivery.</p>
      </AppModal>

      <AppModal
        open={open === 'payments'}
        onOpenChange={(o) => !o && setOpen(null)}
        title="Payment Methods"
        description="You choose how to pay each time you check out."
        footer={
          <AppButton fullWidth onClick={() => setOpen(null)}>
            Got it
          </AppButton>
        }
      >
        <ul className="space-y-2">
          {[
            { icon: CreditCard, label: 'Debit / Credit Card', hint: 'Visa, Mastercard, Verve' },
            { icon: Landmark, label: 'Bank Transfer', hint: 'One-time account number per order' },
            { icon: Smartphone, label: 'USSD / Bank App', hint: 'Dial a code or approve in-app' },
          ].map((m) => (
            <li
              key={m.label}
              className="flex items-center gap-3 rounded-btn-radius bg-muted px-4 py-3"
            >
              <m.icon className="size-5 shrink-0 text-primary" aria-hidden />
              <span>
                <span className="b2-b block text-text">{m.label}</span>
                <span className="f1-r block text-ts">{m.hint}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="f1-r flex items-start gap-1.5 text-ts">
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          All payments are processed by Paystack. {siteConfig.name} never sees or stores your card
          details — cards you save with Paystack appear in its checkout window.
        </p>
      </AppModal>
    </div>
  );
}
