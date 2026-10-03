'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AppButton from '@/components/AppButton';
import AppOtpInput from '@/components/AppOtpInput';

export default function OtpForm({ next }: { next: string }) {
  const router = useRouter();
  const [code, setCode] = useState('');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // TODO(Phase 2): verify OTP, set httpOnly session cookie
        router.push(next);
      }}
      className="space-y-6"
    >
      <AppOtpInput value={code} onChange={setCode} />
      <AppButton type="submit" size="lg" fullWidth disabled={code.length < 6}>
        Verify
      </AppButton>
      <p className="b2-r text-center text-ts">
        Didn&apos;t get it?{' '}
        <button type="button" className="font-semibold text-primary hover:underline">
          Resend code
        </button>
      </p>
    </form>
  );
}
