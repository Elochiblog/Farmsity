import DashboardShell from '@/app/(protected)/components/DashboardShell';

/** Internal Farmsity Ops panel. Role guard lives in src/proxy.ts. */
export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <DashboardShell
      portal="admin"
      badge="Admin panel"
      user={{ name: 'Farmsity Ops', subtitle: 'Internal dashboard' }}
    >
      {children}
    </DashboardShell>
  );
}
