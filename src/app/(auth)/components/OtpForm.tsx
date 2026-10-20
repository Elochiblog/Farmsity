'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import AppButton from '@/components/AppButton';
import AppOtpInput from '@/components/AppOtpInput';
import { useToast } from '@/components/ToastProvider';
import { startDemoSession } from '@/lib/auth/actions';
import { roleForPath } from '@/lib/auth/redirect';
import { useFinishSignIn } from '@/lib/auth/useFinishSignIn';
import { completeSignup, useSignupDraft, useSignupDraftHydrated } from '@/lib/auth/useSignupDraft';
import { formatPhone } from '@/lib/utils';
import type { AuthFlow } from '@/types/auth.types';

const RESEND_AFTER = 30; // seconds

/** 6-digit code → session. Submits on its own once the last digit is in. */
export default function OtpForm({
  flow,
  next,
  changeHref,
}: {
  flow: AuthFlow;
  next: string;
  /** Where "Change" goes to fix the number */
  changeHref: string;
}) {
  const router = useRouter();
  const { showSuccess, showError, showInfo } = useToast();
  const [code, setCode] = useState('');
  const [pending, start] = useTransition();
  const [wait, setWait] = useState(RESEND_AFTER);
  const hydrated = useSignupDraftHydrated();
  const phone = useSignupDraft((s) => s.phone);
  const finishSignIn = useFinishSignIn();

  useEffect(() => {
    if (wait <= 0) return;
    const t = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(t);
  }, [wait]);

  const verify = () => {
    if (pending) return;
    start(async () => {
      try {
        // TODO(Phase 2): verify `code` with the auth provider (this demo accepts any 6 digits)
        if (flow === 'signin') return await finishSignIn(phone, next);

        if (flow === 'reset') {
          // Number confirmed: allow a new password to be set (the API would issue a reset token)
          useSignupDraft.getState().setResetPhone(phone);
          showSuccess('Number confirmed', 'Now choose a new password.');
          router.replace(`/reset-password?next=${encodeURIComponent(next)}`);
          return;
        }

        const farmer = roleForPath(next) === 'farmer';
        const accountType = useSignupDraft.getState().buyer.account?.accountType;
        const { redirectTo } = await startDemoSession(next, farmer ? undefined : accountType);
        const { firstName } = await completeSignup(farmer ? 'farmer' : 'buyer');
        if (farmer) {
          showSuccess(
            'Application submitted',
            `Thank you${firstName ? `, ${firstName}` : ''}! Our field team will call you within 3 working days.`,
          );
        } else {
          showSuccess(
            'Account created',
            `Welcome to Farmsity${firstName ? `, ${firstName}` : ''}!`,
          );
        }
        router.replace(redirectTo);
      } catch {
        showError('Invalid code', 'Check the code and try again.');
      }
    });
  };

  const onResend = () => {
    try {
      // TODO(Phase 2): call auth API to resend OTP
      setCode('');
      setWait(RESEND_AFTER);
      showInfo('New code sent', 'Check your SMS. It expires in 10 minutes.');
    } catch {
      showError("Couldn't resend code", 'Please wait a moment and try again.');
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        verify();
      }}
      className="space-y-6"
    >
      <div className="b2-r flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-muted px-4 py-3">
        <span className="text-ts">
          Sent to{' '}
          <span className="num font-bold text-text">
            {hydrated && phone ? formatPhone(phone) : 'your phone'}
          </span>
        </span>
        <Link href={changeHref} className="f1-b text-primary hover:underline">
          Change number
        </Link>
      </div>

      <AppOtpInput value={code} onChange={setCode} onComplete={verify} autoFocus />

      <AppButton type="submit" size="lg" fullWidth disabled={code.length < 6} loading={pending}>
        {flow === 'signup' ? 'Verify & finish' : flow === 'reset' ? 'Continue' : 'Verify'}
      </AppButton>

      <p className="b2-r text-center text-ts">
        Didn&apos;t get it?{' '}
        {wait > 0 ? (
          <span>
            Resend in{' '}
            <span className="num font-semibold text-text">0:{String(wait).padStart(2, '0')}</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={onResend}
            className="cursor-pointer font-semibold text-primary hover:underline"
          >
            Resend code
          </button>
        )}
      </p>
    </form>
  );
}
