'use client';

import { useState } from 'react';
import { CreditCard, Landmark, Lock, Smartphone } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import AppSettingsRow from '@/components/AppSettingsRow';
import { siteConfig } from '@/lib/config/site.config';

/** Payment Methods row (households: you choose how to pay at each checkout) + explainer dialog. */
export default function PaymentMethods() {
  const [open, setOpen] = useState<'payments' | null>(null);

  return (
    <div className="space-y-3">
      <AppSettingsRow
        icon={CreditCard}
        title="Payment Methods"
        description="Card, bank transfer, USSD"
        onClick={() => setOpen('payments')}
      />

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
