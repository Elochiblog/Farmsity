"use client";

import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

/** Farmer inventory toggle — "Available / Unavailable". */
export function AvailabilityToggle({
  checked,
  onCheckedChange,
  className,
}: {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
      <label htmlFor={id} className={cn("b2-s", checked ? "text-primary" : "text-text-muted")}>
        {checked ? "Available" : "Unavailable"}
      </label>
    </div>
  );
}
