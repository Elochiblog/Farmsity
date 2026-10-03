import { PortalShell } from "@/components/layout/portal-shell";
import { getSession } from "@/lib/auth/session";

/** Farmer portal — mobile-first companion (farmers mainly use WhatsApp). */
export default async function FarmerLayout({ children }: LayoutProps<"/farmer">) {
  const user = await getSession();
  return (
    <PortalShell
      portal="farmer"
      badge="Farmer portal"
      user={{
        name: user.role === "farmer" ? user.name : "Mama Toyin Adeyemi",
        subtitle: "Abeokuta · Verified",
      }}
    >
      {children}
    </PortalShell>
  );
}
