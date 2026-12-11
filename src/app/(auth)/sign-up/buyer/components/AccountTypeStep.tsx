'use client';

import { useState } from 'react';
import { House, Store } from 'lucide-react';
import AppRadioCards from '@/components/AppRadioCards';
import StepActions from '@/app/(auth)/components/StepActions';
import type { AccountType } from '@/types/auth.types';

const OPTIONS = [
  {
    value: 'business',
    label: 'A business',
    description:
      'Restaurant, hotel, caterer or online food vendor. Weekly orders, invoices with VAT, team members.',
    icon: Store,
  },
  {
    value: 'household',
    label: 'My home',
    description: 'Baskets for your household, delivered on Wednesday or Saturday.',
    icon: House,
  },
] as const;

/** Buyer step 2: business or home — decides steps 3 and 4. */
export default function AccountTypeStep({
  defaultType,
  onDone,
}: {
  defaultType: AccountType | undefined;
  onDone: (type: AccountType) => void;
}) {
  const [type, setType] = useState(defaultType);
  const [error, setError] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (type) onDone(type);
        else setError(true);
      }}
      className="space-y-6"
    >
      <AppRadioCards
        size="lg"
        ariaLabel="Who are you ordering for?"
        options={OPTIONS}
        value={type}
        onChange={(v) => {
          setType(v);
          setError(false);
        }}
      />
      {error && (
        <p role="alert" className="f1-m -mt-3 text-error">
          Choose who you are ordering for.
        </p>
      )}
      <StepActions />
    </form>
  );
}
