"use client";

import { useTransition } from "react";
import { Home, Store } from "lucide-react";
import { setDemoAccountType } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";
import type { AccountType } from "@/types";

const OPTIONS: { value: AccountType; label: string; icon: typeof Home }[] = [
  { value: "household", label: "Household", icon: Home },
  { value: "vendor", label: "Business", icon: Store },
];

/**
 * Segmented control (Household | Business) from the buyer dashboard design.
 * DEMO: flips the mocked account type so the vendor layer can be previewed.
 */
export function AccountTypeSwitch({ value }: { value: AccountType }) {
  const [pending, start] = useTransition();
  return (
    <div
      role="radiogroup"
      aria-label="Account view"
      className={cn("inline-flex rounded-btn bg-neutral-100 p-1", pending && "opacity-60")}
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          onClick={() => start(() => setDemoAccountType(o.value))}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 transition-colors f1-s",
            value === o.value
              ? "bg-white text-foreground shadow-card"
              : "text-text-secondary hover:text-foreground",
          )}
        >
          <o.icon className="size-3.5" aria-hidden />
          {o.label}
        </button>
      ))}
    </div>
  );
}
