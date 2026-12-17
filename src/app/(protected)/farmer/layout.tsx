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
        name: user.name,
        subtitle: [
          user.location?.split(',')[0],
          user.verified ? 'Verified' : 'Verification pending',
        ]
          .filter(Boolean)
          .join(' · '),
      }}
      unverifiedEmail={user.emailVerified ? undefined : user.email}
    >
      {children}
    </DashboardShell>
  );
}
