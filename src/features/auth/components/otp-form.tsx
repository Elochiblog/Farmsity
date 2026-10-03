"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

export function OtpForm({ next }: { next: string }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // TODO(Phase 2): verify OTP, set httpOnly session cookie
        router.push(next);
      }}
      className="space-y-6"
    >
      <InputOTP maxLength={6} value={code} onChange={setCode} containerClassName="justify-center">
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, i) => (
            <InputOTPSlot key={i} index={i} className="size-11 text-base sm:size-12" />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <Button type="submit" size="lg" fullWidth disabled={code.length < 6}>
        Verify
      </Button>
      <p className="text-center text-text-secondary b2-r">
        Didn&apos;t get it?{" "}
        <button type="button" className="font-semibold text-primary hover:underline">
          Resend code
        </button>
      </p>
    </form>
  );
}
