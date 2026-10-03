import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { PhoneForm } from "@/features/auth/components/phone-form";

export const metadata: Metadata = { title: "Join as a farmer" };

export default function FarmerSignUpPage() {
  return (
    <AuthShell
      title="Sell your harvest faster. Get paid fairly."
      description="Join Farmsity's network of verified farmers."
      points={[
        "No middleman cut — transparent pricing",
        "Escrow-backed payment to your bank",
        "Order alerts on WhatsApp",
      ]}
    >
      <p className="eyebrow text-ts">Step 1 of 3</p>
      <h2 className="h4-b mt-1 mb-6">Your phone number</h2>
      {/* Next steps (Phase 2): name, farm location (state/LGA), produce categories, farm details */}
      <PhoneForm next="/farmer" />
    </AuthShell>
  );
}
