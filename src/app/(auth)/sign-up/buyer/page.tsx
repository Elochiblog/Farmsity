import type { Metadata } from "next";
import { Home, Store } from "lucide-react";
import { AuthShell } from "@/components/layout/auth-shell";
import { ChoiceCard } from "@/components/shared";
import { PhoneForm } from "@/features/auth/components/phone-form";

export const metadata: Metadata = { title: "Order fresh produce" };

/** ONE sign-up for households and vendors — account type is a selector inside the flow. */
export default async function BuyerSignUpPage({ searchParams }: PageProps<"/sign-up/buyer">) {
  const { type } = await searchParams;
  const accountType = type === "vendor" ? "vendor" : "household";
  return (
    <AuthShell
      title="Fresh produce, straight to your door."
      description="One sign-up for households and food businesses."
      points={[
        "Verified farmers on every order",
        "Standing orders & bulk pricing for businesses",
        "First 3 orders free on any business plan",
      ]}
    >
      <p className="eyebrow text-text-muted">Step 1 of 3</p>
      <h2 className="mt-1 h4-b">Create your account</h2>
      <fieldset className="mt-6 space-y-3">
        <legend className="mb-3 b2-s">Account type</legend>
        <ChoiceCard
          href="?type=household"
          icon={Home}
          title="Household"
          description="Fresh produce for your home"
          selected={accountType === "household"}
        />
        <ChoiceCard
          href="?type=vendor"
          icon={Store}
          title="Food business"
          description="Caterers, restaurants & food trucks"
          selected={accountType === "vendor"}
        />
      </fieldset>
      <div className="mt-6">
        <PhoneForm next="/buyer" />
      </div>
    </AuthShell>
  );
}
