import type { Metadata } from 'next';
import { getSession } from '@/lib/auth/session';
import BillingView from './components/BillingView';

export const metadata: Metadata = { title: 'Billing' };

export default async function BillingPage() {
  const user = await getSession();
  return <BillingView userId={user.id} fallbackPlan={user.plan ?? 'starter'} />;
}
