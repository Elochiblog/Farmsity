import { redirect } from 'next/navigation';
import { getSession, isVendor } from '@/lib/auth/session';

/**
 * Guard for vendor-only tools (bulk order, standing orders, billing).
 * The route group "(vendor)" does not change the URL — /buyer/bulk-order etc.
 */
export default async function VendorOnlyLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  if (!isVendor(user)) redirect('/buyer');
  return children;
}
