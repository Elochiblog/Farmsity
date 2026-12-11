'use client';

import { useRouter } from 'next/navigation';
import { useFinishSignIn } from '@/lib/auth/useFinishSignIn';
import { useSignupDraft, useSignupDraftHydrated } from '@/lib/auth/useSignupDraft';
import { useToast } from '@/components/ToastProvider';
import type { AuthFlow } from '@/types/auth.types';
import OtpCodeForm from './OtpCodeForm';

/** /verify: the code for sign-in (→ session) or password reset (→ choose a new password). */
export default function VerifyCodeForm({
  flow,
  next,
  changeHref,
}: {
  flow: AuthFlow;
  next: string;
  changeHref: string;
}) {
  const router = useRouter();
  const { showSuccess } = useToast();
  const hydrated = useSignupDraftHydrated();
  const phone = useSignupDraft((s) => s.phone);
  const finishSignIn = useFinishSignIn();

  return (
    <OtpCodeForm
      phone={hydrated ? phone || undefined : undefined}
      changeHref={changeHref}
      submitLabel={flow === 'reset' ? 'Continue' : 'Verify and sign in'}
      onVerify={async () => {
        // TODO(Phase 2): verify the code with the auth provider (this demo accepts any 6 digits)
        if (flow === 'signin') return finishSignIn(phone, next);
        // Number confirmed: allow a new password to be set (the API would issue a reset token)
        useSignupDraft.getState().setResetPhone(phone);
        showSuccess('Number confirmed', 'Now choose a new password.');
        router.replace(`/reset-password?next=${encodeURIComponent(next)}`);
      }}
    />
  );
}
