import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/layout/auth-shell";
import { PhoneForm } from "@/features/auth/components/phone-form";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <AuthShell
      title="Welcome back."
      description="Sign in with your phone number. We'll text you a one-time code."
    >
      <h2 className="h4-b">Sign in</h2>
      <p className="mt-2 mb-6 text-text-secondary b2-r">Enter the number you registered with.</p>
      <PhoneForm next="/buyer" submitLabel="Send code" />
      <p className="mt-6 text-center text-text-secondary b2-r">
        New to Farmsity?{" "}
        <Link href="/get-started" className="font-bold text-primary hover:underline">
          Get started
        </Link>
      </p>
    </AuthShell>
  );
}
