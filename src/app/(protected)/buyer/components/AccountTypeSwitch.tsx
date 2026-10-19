'use client';

import { useTransition } from 'react';
import { ChefHat, Home } from 'lucide-react';
import AppSegmentedControl from '@/components/AppSegmentedControl';
import { setDemoAccountType } from '@/lib/auth/actions';
import type { AccountType } from '@/types/auth.types';

/**
 * "Household | Caterer" switch from the buyer dashboard design.
 * DEMO: flips the mocked account type so the vendor layer can be previewed.
 */
export default function AccountTypeSwitch({ value }: { value: AccountType }) {
  const [pending, start] = useTransition();
  return (
    <AppSegmentedControl<AccountType>
      ariaLabel="Account view"
      value={value}
      disabled={pending}
      onChange={(v) => start(() => setDemoAccountType(v))}
      options={[
        { value: 'household', label: 'Household', icon: <Home aria-hidden /> },
        { value: 'vendor', label: 'Caterer', icon: <ChefHat aria-hidden /> },
      ]}
    />
  );
}
