'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import AppButton from '@/components/AppButton';
import AppOtpInput from '@/components/AppOtpInput';
import { useToast } from '@/components/ToastProvider';
import { startDemoSession } from '@/lib/auth/actions';
import type { AuthFlow } from '@/types/auth.types';

export default function OtpForm({ flow, next }: { flow: AuthFlow; next: string }) {
  const router = useRouter();
  const { showSuccess, showError, showInfo } = useToast();
  const [code, setCode] = useState('');
  const [pending, start] = useTransition();

  const onResend = () => {
    try {
      // TODO(Phase 2): call auth API to resend OTP
      setCode('');
      showInfo('New code sent', 'Check your SMS — it expires in 10 minutes.');
    } catch {
      showError("Couldn't resend code", 'Please wait a moment and try again.');
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          try {
            const { redirectTo } = await startDemoSession(next);
            if (flow === 'signup') showSuccess('Account created', 'Welcome to Farmsity!');
            else showSuccess('Welcome back', "You're signed in.");
            router.replace(redirectTo);
          } catch {
            showError('Invalid code', 'Check the code and try again.');
          }
        });
      }}
      className="space-y-6"
    >
      <AppOtpInput value={code} onChange={setCode} />
      <AppButton type="submit" size="lg" fullWidth disabled={code.length < 6} loading={pending}>
        Verify
      </AppButton>
      <p className="b2-r text-center text-ts">
        Didn&apos;t get it?{' '}
        <button
          type="button"
          onClick={onResend}
          className="font-semibold text-primary hover:underline"
        >
          Resend code
        </button>
      </p>
    </form>
  );
}
