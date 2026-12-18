'use client';

import AppButton from '@/components/AppButton';
import AppModal from '@/components/AppModal';
import { useToast } from '@/components/ToastProvider';
import { errorMessage } from '@/lib/api/client';
import { useLogout } from '@/lib/auth/useLogout';

/** "Log out of Farmsity?" confirmation, opened by every Log out button (sidebar, menu, settings). */
export default function AppLogoutDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { logout, pending } = useLogout();
  const { showError } = useToast();

  const confirm = async () => {
    try {
      await logout(); // on success the page changes to sign-in
    } catch (e) {
      showError("Couldn't log out", errorMessage(e));
    }
  };

  return (
    <AppModal
      open={open}
      // Can't be dismissed halfway through logging out
      onOpenChange={(next) => !pending && onOpenChange(next)}
      title="Log out of Farmsity?"
      description="You'll need your email and password to sign in again. Your basket on this device will be cleared."
      footer={
        <>
          <AppButton variant="outline" disabled={pending} onClick={() => onOpenChange(false)}>
            Cancel
          </AppButton>
          <AppButton variant="danger" loading={pending} disabled={pending} onClick={confirm}>
            {pending ? 'Logging out…' : 'Log out'}
          </AppButton>
        </>
      }
    />
  );
}
