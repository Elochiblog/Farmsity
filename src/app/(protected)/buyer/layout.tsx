import DashboardShell from '@/app/(protected)/components/DashboardShell';
import { getSession, isBusiness } from '@/lib/auth/session';
import { planLabel } from '@/lib/business/plans';

/** ONE buyer app for households + businesses. Business-only nav items show for business accounts. */
export default async function BuyerLayout({ children }: LayoutProps<'/buyer'>) {
  const user = await getSession();
  const business = isBusiness(user);
  return (
    <DashboardShell
      portal="buyer"
      topbar="desktop"
      showBusinessTools={business}
      badge={business ? 'Business account' : 'Household account'}
      user={{
        id: user.id,
        nameFromProfile: !business,
        name: business ? user.businessName! : user.name,
        subtitle: business ? planLabel(user.plan ?? 'starter') : user.location,
      }}
      unverifiedEmail={user.emailVerified ? undefined : user.email}
    >
      {children}
    </DashboardShell>
  );
}
