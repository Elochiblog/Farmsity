'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ToastProvider';
import { useSignupDraft } from '@/lib/auth/useSignupDraft';
import { formatPhone } from '@/lib/utils';
import type { AuthFlow } from '@/types/auth.types';

/** Sends the one-time code to a (normalised +234) number, then opens /verify. Used by sign-in and both sign-ups. */
export function useSendCode() {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const setPhone = useSignupDraft((s) => s.setPhone);

  return async (phone: string, { flow, next }: { flow: AuthFlow; next: string }) => {
    try {
      // TODO(Phase 2): call auth API to send OTP (Termii / Twilio Verify)
      setPhone(phone);
      showSuccess('Code sent', `We texted a 6-digit code to ${formatPhone(phone)}.`);
      router.push(`/verify?${new URLSearchParams({ flow, next })}`);
    } catch {
      showError("Couldn't send code", 'Check your number and try again.');
    }
  };
}
