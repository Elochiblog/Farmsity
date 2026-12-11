import DashboardShell from '@/app/(protected)/components/DashboardShell';
import { getSession } from '@/lib/auth/session';

/** Farmer portal — mobile-first companion (farmers mainly use WhatsApp). No top bar. */
export default async function FarmerLayout({ children }: LayoutProps<'/farmer'>) {
  const user = await getSession();
  return (
    <DashboardShell
      portal="farmer"
      badge="Farmer portal"
      topbar="none"
      user={{
        id: user.id,
        nameFromProfile: true,
        name: user.role === 'farmer' ? user.name : 'Mama Toyin Adeyemi',
        subtitle: 'Abeokuta · Verified',
      }}
    >
      {children}
    </DashboardShell>
  );
}
