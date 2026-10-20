import { redirect } from 'next/navigation';
import { getSession, isBusiness } from '@/lib/auth/session';

/**
 * Guard for business-only tools (bulk order, standing orders, billing).
 * The route group "(business)" does not change the URL — /buyer/bulk-order etc.
 */
export default async function BusinessOnlyLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!isBusiness(user)) redirect('/buyer');
  return children;
}
