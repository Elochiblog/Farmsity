'use client';

import AppAvatar from '@/components/AppAvatar';
import { fullName, useProfileEdit } from '@/lib/profile/useProfileEdits';

/** Avatar for the signed-in user: initials follow the name they saved (sign-up / Profile). */
export default function AppProfileAvatar({
  userId,
  fallback,
  ...props
}: { userId: string; fallback: string } & Omit<React.ComponentProps<typeof AppAvatar>, 'name'>) {
  const edit = useProfileEdit(userId);
  return <AppAvatar name={(edit && fullName(edit)) || fallback} {...props} />;
}
