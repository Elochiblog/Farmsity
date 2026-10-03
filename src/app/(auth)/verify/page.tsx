import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { OtpForm } from "@/features/auth/components/otp-form";

export const metadata: Metadata = { title: "Verify your number" };

export default async function VerifyPage({ searchParams }: PageProps<"/verify">) {
  const { next } = await searchParams;
  const safeNext = typeof next === "string" && next.startsWith("/") ? next : "/buyer";
  return (
    <AuthShell title="Check your phone." description="We sent a 6-digit code by SMS.">
      <h2 className="h4-b">Enter verification code</h2>
      <p className="mt-2 mb-6 text-text-secondary b2-r">The code expires in 10 minutes.</p>
      <OtpForm next={safeNext} />
    </AuthShell>
  );
}
