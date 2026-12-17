'use client';

import { useEffect, useRef, useState } from 'react';
import { MailCheck, MailX } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppSkeleton from '@/components/AppSkeleton';
import AppSuccessState from '@/components/AppSuccessState';
import { authApi } from '@/lib/api/auth.api';
import { ApiError, errorMessage } from '@/lib/api/client';

type State = { status: 'checking' } | { status: 'done' } | { status: 'failed'; message: string };

/**
 * Opened from the verification email: confirms the address as soon as the page loads.
 * `home` is where "Continue" goes (the user's dashboard when signed in on this device).
 */
export default function VerifyEmail({ token, home }: { token?: string; home: string }) {
  const [state, setState] = useState<State>(
    token
      ? { status: 'checking' }
      : { status: 'failed', message: 'This link is incomplete. Open it again from the email.' },
  );
  const sent = useRef(false);

  useEffect(() => {
    if (!token || sent.current) return; // StrictMode runs effects twice in dev: links work once
    sent.current = true;
    authApi
      .verifyEmail(token)
      .then(() => setState({ status: 'done' }))
      .catch((e: unknown) =>
        setState({
          status: 'failed',
          message:
            e instanceof ApiError && e.code === 'LINK_INVALID'
              ? 'This link has expired or was already used. If your email is not confirmed yet, send a new link from your dashboard.'
              : errorMessage(e),
        }),
      );
  }, [token]);

  if (state.status === 'checking') {
    return (
      <div aria-busy aria-label="Confirming your email" className="space-y-4">
        <AppSkeleton className="h-6 w-2/3" />
        <AppSkeleton className="h-13 w-full rounded-xl" />
      </div>
    );
  }
  if (state.status === 'done') {
    return (
      <AppSuccessState
        icon={MailCheck}
        title="Email confirmed"
        description="Thank you. We'll send receipts here, and you can use it to reset your password."
        actions={
          <AppButton href={home} size="lg">
            Continue
          </AppButton>
        }
      />
    );
  }
  return (
    <AppSuccessState
      icon={MailX}
      title="We couldn't confirm your email"
      description={state.message}
      actions={
        <AppButton href={home} size="lg">
          Continue
        </AppButton>
      }
    />
  );
}
