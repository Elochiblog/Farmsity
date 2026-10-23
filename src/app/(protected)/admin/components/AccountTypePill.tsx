import AppPill from '@/components/AppPill';
import type { AccountType } from '@/types/auth.types';

/** Household (green) or Business (gold) buyer — Ops order and user lists. */
export default function AccountTypePill({ type }: { type: AccountType }) {
  return type === 'business' ? (
    <AppPill tone="gold" caps>
      Business
    </AppPill>
  ) : (
    <AppPill tone="secondary" caps>
      Household
    </AppPill>
  );
}
