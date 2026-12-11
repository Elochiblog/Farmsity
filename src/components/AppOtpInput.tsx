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
      containerClassName="justify-start"
    >
      {/* Separate boxes (Figma), so each digit reads on its own */}
      <InputOTPGroup className="gap-2 min-[380px]:gap-2.5 sm:gap-3">
        {Array.from({ length }, (_, i) => (
          <InputOTPSlot
            key={i}
            index={i}
            className="h-12 w-11 rounded-xl border bg-white text-lg font-semibold first:rounded-xl last:rounded-xl min-[380px]:w-12 sm:size-14 sm:text-xl"
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
