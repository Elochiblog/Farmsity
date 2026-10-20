'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import AppPlanPicker from '@/components/AppPlanPicker';
import StepActions from '@/app/(auth)/components/StepActions';
import type { BusinessPlanId } from '@/types/auth.types';

/** Business step 3: pick a plan (pre-selected from monthly spend). Submitting sends the phone code. */
export default function BusinessPlanStep({
  defaultPlan,
  recommended,
  onBack,
  onDone,
}: {
  defaultPlan: BusinessPlanId;
  recommended: BusinessPlanId;
  onBack: (plan: BusinessPlanId) => void;
  onDone: (plan: BusinessPlanId) => void;
}) {
  const [plan, setPlan] = useState(defaultPlan);
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true); // keep the spinner while /verify loads
        onDone(plan);
      }}
      className="space-y-5"
    >
      <AppPlanPicker value={plan} onChange={setPlan} recommended={recommended} />
      <p className="f1-r flex gap-2 rounded-xl bg-muted px-3.5 py-3 text-ts">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        <span>
          Nothing to pay today. Your <strong className="text-text">first 3 orders are free</strong>{' '}
          on any plan, and you can change plans anytime in Billing.
        </span>
      </p>
      <StepActions submitLabel="Start Shopping" loading={sent} onBack={() => onBack(plan)} />
    </form>
  );
}
