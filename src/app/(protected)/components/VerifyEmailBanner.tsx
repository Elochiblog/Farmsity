'use client';

import { useState } from 'react';
import { MailCheck } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCalloutBanner from '@/components/AppCalloutBanner';
import { useToast } from '@/components/ToastProvider';
import { authApi } from '@/lib/api/auth.api';
import { errorMessage } from '@/lib/api/client';

/**
 * Top of every dashboard page until the user opens the link in the verification email. The account
 * works without it; a confirmed email is how they get back in if they forget their password.
 */
export default function VerifyEmailBanner({ email }: { email: string }) {
  const { showSuccess, showError } = useToast();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const resend = async () => {
    setSending(true);
    try {
      await authApi.resendVerification();
      setSent(true);
      showSuccess('Link sent', `Check ${email}. It can take a minute to arrive.`);
    } catch (e) {
      showError("Couldn't send the link", errorMessage(e));
    } finally {
      setSending(false);
    }
  };

  return (
    <AppCalloutBanner
      tone="warm"
      icon={MailCheck}
      title="Confirm your email"
      description={
        <>
          We sent a link to <span className="break-all text-text">{email}</span>. Confirming it
          lets you reset your password if you ever forget it.
        </>
      }
      action={
        <AppButton variant="outline" size="sm" loading={sending} disabled={sent} onClick={resend}>
          {sent ? 'Link sent' : 'Resend link'}
        </AppButton>
      }
      className="mb-6"
    />
  );
}
