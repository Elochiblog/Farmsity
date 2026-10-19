import DashboardShell from '@/app/(protected)/components/DashboardShell';
import { getSession, isVendor } from '@/lib/auth/session';

/** ONE buyer app for households + vendors. Vendor-only nav items show for vendor accounts. */
export default async function BuyerLayout({ children }: LayoutProps<'/buyer'>) {
  const user = await getSession();
  const vendor = isVendor(user);
  return (
    <DashboardShell
      portal="buyer"
      showVendorTools={vendor}
      badge={vendor ? 'Business account' : undefined}
      user={{
        id: user.id,
        nameFromProfile: !vendor,
        name: vendor ? user.businessName! : user.name,
        subtitle: vendor ? 'Premium plan' : user.location,
      }}
    >
      {children}
    </DashboardShell>
  );
}
