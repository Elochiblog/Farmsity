'use client';

import Link from 'next/link';
import { useEffect, useState, useTransition } from 'react';
import AppButton from '@/components/AppButton';
import AppOtpInput from '@/components/AppOtpInput';
import { useToast } from '@/components/ToastProvider';
import { useSendCode, type CodeChannel } from '@/lib/auth/useSendCode';
import { formatPhoneLocal } from '@/lib/utils';
import StepActions from './StepActions';

const RESEND_AFTER = 60; // seconds

/**
 * "Enter the code": 6 digits (submits once the last one is in), SMS resend timer, and WhatsApp /
 * phone-call fallbacks. Shared by sign-in, password reset and both sign-ups — `onVerify` decides
 * what a correct code does.
 */
export default function OtpCodeForm({
  phone,
  onVerify,
  submitLabel = 'Verify',
  note,
  changeHref,
}: {
  /** Normalised +234 number the code went to (undefined while loading) */
  phone: string | undefined;
  /** Throw to show "Invalid code" */
  onVerify: (code: string) => Promise<void>;
  submitLabel?: string;
  /** Small line under the button, e.g. "Next: tell us who you are ordering for." */
  note?: React.ReactNode;
  /** "Wrong number?" link back to where it was typed */
  changeHref: string;
}) {
  const { showError } = useToast();
  const sendCode = useSendCode();
  const [code, setCode] = useState('');
  const [pending, start] = useTransition();
  const [wait, setWait] = useState(RESEND_AFTER);

  useEffect(() => {
    if (wait <= 0) return;
    const t = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(t);
  }, [wait]);

  const verify = (value = code) => {
    if (pending || value.length < 6) return;
    start(async () => {
      try {
        // TODO(Phase 2): check `value` with the auth provider (this demo accepts any 6 digits)
        await onVerify(value);
      } catch {
        setCode('');
        showError('Invalid code', 'Check the code and try again.');
      }
    });
  };

  const resend = async (channel: CodeChannel) => {
    if (!phone) return;
    if (await sendCode(phone, { channel })) {
      setCode('');
      setWait(RESEND_AFTER);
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
      <p className="b1-r -mt-2 text-ts sm:-mt-4 sm:text-lg">
        Sent by SMS to{' '}
        <span className="num text-text">{phone ? formatPhoneLocal(phone) : 'your phone'}</span>.{' '}
        <Link href={changeHref} className="b2-m whitespace-nowrap text-primary hover:underline">
          Wrong number?
        </Link>
      </p>

      <AppOtpInput value={code} onChange={setCode} onComplete={verify} autoFocus />

      <div className="space-y-4">
        <p className="b2-r text-ts sm:text-base">
          Didn&apos;t get it?{' '}
          {wait > 0 ? (
            <span className="b2-b ml-1 text-ts sm:text-base">
              Resend in <span className="num">0:{String(wait).padStart(2, '0')}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => resend('sms')}
              className="b2-b ml-1 cursor-pointer text-primary hover:underline sm:text-base"
            >
              Resend code
            </button>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <AppButton
            variant="outline"
            onClick={() => resend('whatsapp')}
            className="h-11 rounded-xl border-primary px-5 sm:h-12 sm:text-base"
          >
            Get code on WhatsApp
          </AppButton>
          <AppButton variant="link" onClick={() => resend('call')} className="sm:text-base">
            Call me
          </AppButton>
        </div>
      </div>

      <StepActions submitLabel={submitLabel} loading={pending} disabled={code.length < 6} />
      {note && <p className="b2-r text-ts">{note}</p>}
    </form>
  );
}
