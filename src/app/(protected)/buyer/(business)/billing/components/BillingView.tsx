'use client';

import { useState } from 'react';
import { CalendarDays, CreditCard, Receipt, ShieldCheck, TrendingUp } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import AppCard from '@/components/AppCard';
import AppModal from '@/components/AppModal';
import AppPageHeader from '@/components/AppPageHeader';
import AppPill from '@/components/AppPill';
import AppSectionHeader from '@/components/AppSectionHeader';
import AppStatCard from '@/components/AppStatCard';
import { useToast } from '@/components/ToastProvider';
import { planLabel } from '@/lib/business/plans';
import { usePlan } from '@/lib/business/usePlan';
import { businessInvoices, invoiceTotal } from '@/lib/data/mock.data';
import { formatDate, formatNaira, formatNairaCompact } from '@/lib/utils';
import type { BusinessPlanId } from '@/types/auth.types';
import ChangePlanDialog from './ChangePlanDialog';
import InvoiceTable from './InvoiceTable';

/** DEMO: renewal date + mandate until the billing API returns them. */
const RENEWS_ON = '2026-08-01';
const MANDATE = { bank: 'Guaranty Trust Bank', short: 'GTB', last4: '4572' };

/** Billing: balance, plan (change), payment method, invoices (Net-30 plans). */
export default function BillingView({
  userId,
  fallbackPlan,
}: {
  userId: string;
  fallbackPlan: BusinessPlanId;
}) {
  const plan = usePlan(userId, fallbackPlan);
  const { showInfo } = useToast();
  const [changingPlan, setChangingPlan] = useState(false);
  const [changingPayment, setChangingPayment] = useState(false);

  const unpaid = businessInvoices.filter((i) => i.status === 'unpaid');
  const balance = unpaid.reduce((sum, i) => sum + invoiceTotal(i), 0);
  const thisYear = businessInvoices
    .filter((i) => i.issuedAt.startsWith('2026'))
    .reduce((sum, i) => sum + invoiceTotal(i), 0);
  const perks = [
    plan.bulkDiscount > 0 && `${Math.round(plan.bulkDiscount * 100)}% bulk discount`,
    plan.netThirty && 'Net-30 invoicing',
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Billing"
        badge={
          <p className="b2-r text-ts">
            {planLabel(plan.id)} · {plan.netThirty ? 'Net-30 invoicing' : 'Pay per order'}
          </p>
        }
      />

      {plan.netThirty && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <AppStatCard
            tone="highlight"
            icon={TrendingUp}
            label="Current Balance"
            value={formatNaira(balance)}
          />
          <AppStatCard
            icon={CalendarDays}
            label="Due Date"
            value={unpaid[0] ? formatDate(unpaid[0].dueAt) : 'Nothing due'}
          />
          <AppStatCard
            icon={Receipt}
            label="This Year"
            value={formatNairaCompact(thisYear)}
            className="col-span-2 lg:col-span-1"
          />
        </div>
      )}

      <section
        aria-label="Your plan"
        className="flex flex-col gap-4 rounded-card border border-primary/20 bg-surface bg-linear-to-r from-primary-light to-primary-light p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div className="space-y-1.5">
          <AppPill tone="gold" caps>
            {planLabel(plan.id)}
          </AppPill>
          <p className="h5-b num text-text">
            {plan.priceKobo ? (
              <>
                {formatNaira(plan.priceKobo)} <span className="b2-r text-ts">/ month</span>
              </>
            ) : (
              'Free'
            )}
          </p>
          <p className="f1-r text-ts">
            {[plan.priceKobo ? `Renews ${formatDate(RENEWS_ON)}` : 'No monthly fee', ...perks].join(
              ' · ',
            )}
          </p>
        </div>
        <AppButton
          variant="secondary"
          onClick={() => setChangingPlan(true)}
          className="self-start sm:self-center"
        >
          Change Plan
        </AppButton>
      </section>

      <AppCard
        as="section"
        title={
          <span className="flex items-center gap-2">
            <CreditCard className="size-5 text-primary" aria-hidden /> Payment Method
          </span>
        }
        action={
          <AppButton variant="outline" size="sm" onClick={() => setChangingPayment(true)}>
            Change
          </AppButton>
        }
      >
        <div className="flex items-center gap-3 rounded-xl border p-3 sm:p-4">
          <span className="f1-b flex h-8 w-11 shrink-0 items-center justify-center rounded-md bg-soil text-white">
            {MANDATE.short}
          </span>
          <div className="min-w-0">
            <p className="b2-b truncate text-text">
              {MANDATE.bank} · <span className="num">••••{MANDATE.last4}</span>
            </p>
            <p className="f1-r text-ts">
              {plan.netThirty ? 'Direct Debit · Authorised' : 'Saved for plan fees · Authorised'}
            </p>
          </div>
        </div>
      </AppCard>

      {plan.netThirty ? (
        <section className="space-y-4">
          <AppSectionHeader eyebrow="Invoice history" />
          <InvoiceTable invoices={businessInvoices} />
        </section>
      ) : (
        <AppCalloutBanner
          icon={Receipt}
          title="You pay for each order at checkout"
          description="Receipts are in Orders. Upgrade to Premium for one monthly invoice with 30 days to pay."
          action={<AppButton onClick={() => setChangingPlan(true)}>See Premium</AppButton>}
        />
      )}

      <ChangePlanDialog
        open={changingPlan}
        onOpenChange={setChangingPlan}
        userId={userId}
        current={plan.id}
      />

      <AppModal
        open={changingPayment}
        onOpenChange={setChangingPayment}
        title="Change payment method"
        description="You'll authorise a new card or bank account on Paystack's secure page. Farmsity never sees your card details."
        footer={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AppButton variant="outline" onClick={() => setChangingPayment(false)}>
              Cancel
            </AppButton>
            <AppButton
              startIcon={<ShieldCheck />}
              onClick={() => {
                // TODO(Phase 5): Paystack authorisation (card / direct-debit mandate) → webhook updates it
                setChangingPayment(false);
                showInfo('Paystack not connected yet', 'This opens Paystack once billing is live.');
              }}
            >
              Continue to Paystack
            </AppButton>
          </div>
        }
      />
    </div>
  );
}
