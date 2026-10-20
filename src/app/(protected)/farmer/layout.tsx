import DashboardShell from '@/app/(protected)/components/DashboardShell';
import { getSession } from '@/lib/auth/session';

/** Farmer portal — mobile-first companion (farmers mainly use WhatsApp). */
export default async function FarmerLayout({ children }: LayoutProps<'/farmer'>) {
  const user = await getSession();
  return (
    <DashboardShell
      portal="farmer"
      badge="Farmer portal"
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
