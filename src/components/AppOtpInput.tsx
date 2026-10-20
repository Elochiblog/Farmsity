'use client';

import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

export interface AppOtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  /** Fires once all digits are in — lets the form submit without a tap */
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
}

/** One-time-code input (SMS verification). */
export default function AppOtpInput({
  value,
  onChange,
  length = 6,
  onComplete,
  autoFocus,
}: AppOtpInputProps) {
  return (
    <InputOTP
      maxLength={length}
      value={value}
      onChange={onChange}
      onComplete={onComplete}
      autoFocus={autoFocus}
      aria-label="Verification code"
      containerClassName="justify-center"
    >
      <InputOTPGroup>
        {Array.from({ length }, (_, i) => (
          <InputOTPSlot
            key={i}
            index={i}
            className="size-10 text-base min-[360px]:size-11 sm:size-12"
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
