'use client';

import { LogOut } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { useToast } from '@/components/ToastProvider';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { errorMessage } from '@/lib/api/client';
import { useLogout } from '@/lib/auth/useLogout';

/**
 * "Log out of Farmsity?" confirmation, opened by every Log out button (sidebar, account menu,
 * settings cards). Compact and centred: icon, question, one line, two equal buttons.
 */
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
    // Can't be dismissed (Esc, overlay) halfway through logging out
    <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <DialogContent
        showCloseButton={false}
        className="gap-0 rounded-card p-6 text-center sm:max-w-sm sm:p-7"
      >
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-error-light ring-8 ring-error-light/40">
          <LogOut className="size-6 text-error" aria-hidden />
        </span>

        <DialogTitle className="h6-b mt-5 text-text">Log out of Farmsity?</DialogTitle>
        <DialogDescription className="b2-r mt-2 text-ts">
          You&apos;ll need your email and password to sign in again.
        </DialogDescription>

        {/* Cancel comes first so it gets the initial focus (Enter never logs out by accident);
            on phones Log out is shown on top, where it's easiest to reach */}
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
          <AppButton
            variant="outline"
            fullWidth
            disabled={pending}
            onClick={() => onOpenChange(false)}
            className="sm:flex-1"
          >
            Cancel
          </AppButton>
          <AppButton
            variant="danger"
            fullWidth
            loading={pending}
            disabled={pending}
            onClick={confirm}
            className="sm:flex-1"
          >
            {pending ? 'Logging out…' : 'Log out'}
          </AppButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
