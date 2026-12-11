'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ToastProvider';
import { useSignupDraft } from '@/lib/auth/useSignupDraft';
import { formatPhoneLocal } from '@/lib/utils';
import type { AuthFlow } from '@/types/auth.types';

export type CodeChannel = 'sms' | 'whatsapp' | 'call';

const SENT: Record<CodeChannel, (phone: string) => [string, string]> = {
  sms: (p) => ['Code sent', `We texted a 6-digit code to ${p}.`],
  whatsapp: (p) => ['Code sent on WhatsApp', `Check WhatsApp on ${p} for your 6-digit code.`],
  call: (p) => ['Calling you now', `Answer the call on ${p} to hear your code.`],
};

/**
 * Sends the one-time code to a (normalised +234) number. With `to`, it then opens /verify (sign-in,
 * password reset); sign-up confirms the code on its own step, so it passes nothing.
 * Resolves true when the code was sent.
 */
export function useSendCode() {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const setPhone = useSignupDraft((s) => s.setPhone);

  return async (
    phone: string,
    { to, channel = 'sms' }: { to?: { flow: AuthFlow; next: string }; channel?: CodeChannel } = {},
  ) => {
    try {
      // TODO(Phase 2): call the auth API to send the OTP by `channel` (Termii / Twilio Verify)
      setPhone(phone);
      showSuccess(...SENT[channel](formatPhoneLocal(phone)));
      if (to) router.push(`/verify?${new URLSearchParams(to)}`);
      return true;
    } catch {
      showError("Couldn't send code", 'Check your number and try again.');
      return false;
    }
  };
}
