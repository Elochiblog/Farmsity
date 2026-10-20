'use client';

import { fullName, useProfileEdit } from '@/lib/profile/useProfileEdits';

/**
 * The signed-in user's display name for server-rendered headings: shows the session name, then the
 * name they saved (sign-up / Profile page) once the browser store loads.
 */
export default function AppProfileName({
  userId,
  fallback,
  business,
}: {
  userId: string;
  fallback: string;
  /** Show the business name instead of the person's */
  business?: boolean;
}) {
  const edit = useProfileEdit(userId);
  if (!edit) return fallback;
  return (business ? edit.businessName : fullName(edit)) || fallback;
}
