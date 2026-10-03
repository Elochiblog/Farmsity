import { PortalShell } from "@/components/layout/portal-shell";
import { getSession, isVendor } from "@/lib/auth/session";

/** ONE buyer app for households + vendors. Vendor-only nav items show when showVendorTools is true. */
export default async function BuyerLayout({ children }: LayoutProps<"/buyer">) {
  const user = await getSession();
  const vendor = isVendor(user);

  return (
    <PortalShell
      portal="buyer"
      showVendorTools={vendor}
      badge={vendor ? "Business account" : undefined}
      user={{
        name: vendor ? user.businessName! : user.name,
        subtitle: vendor ? "Premium plan" : user.location,
      }}
    >
      {children}
    </PortalShell>
  );
}
