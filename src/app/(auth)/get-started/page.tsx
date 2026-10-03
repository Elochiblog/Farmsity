import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, Sprout } from "lucide-react";
import { AuthShell } from "@/components/layout/auth-shell";
import { ChoiceCard } from "@/components/shared";

export const metadata: Metadata = { title: "Get started" };

export default function GetStartedPage() {
  return (
    <AuthShell
      title="Nigeria's food chain, reimagined."
      description="Starting in Lagos, on a mission to transform how food moves from farm to table across Nigeria."
      points={[
        "Order fresh produce — for households and caterers",
        "Join as a farmer — sell faster, earn fairly",
        "Full traceability from farm to doorstep",
        "No middlemen, no waste, no compromise",
      ]}
    >
      <h2 className="h4-b">How will you use Farmsity?</h2>
      <p className="mt-2 text-text-secondary b2-r">Choose your path to get started.</p>
      <div className="mt-6 space-y-3">
        <ChoiceCard
          href="/sign-up/buyer"
          icon={Leaf}
          title="Order Fresh Produce"
          description="For households and food businesses — one sign-up, choose your account type inside"
        />
        <ChoiceCard
          href="/sign-up/farmer"
          icon={Sprout}
          title="Join as a Farmer"
          description="Sell your harvest directly to buyers across Nigeria. Get paid fairly and on time."
        />
      </div>
      <p className="mt-6 text-center text-text-secondary b2-r">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-bold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
