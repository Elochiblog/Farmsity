import DashboardShell from '@/app/(protected)/components/DashboardShell';
import { getSession } from '@/lib/auth/session';

/** Internal Farmsity Ops panel. Role guard lives in src/proxy.ts. */
export default async function AdminLayout({ children }: LayoutProps<'/admin'>) {
  const user = await getSession();
  return (
    <DashboardShell
      portal="admin"
      topbar="mobile"
      wide
      badge="Operations console"
      user={{ id: user.id, name: user.name, subtitle: 'Internal dashboard' }}
      unverifiedEmail={user.emailVerified ? undefined : user.email}
    >
      {children}
    </DashboardShell>
  );
}
