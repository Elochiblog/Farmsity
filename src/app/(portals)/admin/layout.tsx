import { PortalShell } from "@/components/layout/portal-shell";

/** Internal Farmsity Ops panel. Role guard lives in src/proxy.ts. */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <PortalShell
      portal="admin"
      badge="Admin panel"
      user={{ name: "Farmsity Ops", subtitle: "Internal dashboard" }}
    >
      {children}
    </PortalShell>
  );
}
