import DashboardShell from '@/app/(protected)/components/DashboardShell';

/** Internal Farmsity Ops panel. Role guard lives in src/proxy.ts. */
export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <DashboardShell
      portal="admin"
      topbar="mobile"
      wide
      badge="Operations console"
      user={{ id: 'a_1', name: 'Farmsity Ops', subtitle: 'Internal dashboard' }}
    >
      {children}
    </DashboardShell>
  );
}
