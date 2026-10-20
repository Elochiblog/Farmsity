import type { Metadata } from 'next';
import { getSession } from '@/lib/auth/session';
import StandingOrdersManager from './components/StandingOrdersManager';

export const metadata: Metadata = { title: 'Standing Orders' };

export default async function StandingOrdersPage() {
  const user = await getSession();
  return <StandingOrdersManager userId={user.id} fallbackPlan={user.plan ?? 'starter'} />;
}
