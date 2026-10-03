import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const TRACKING_STEPS = [
  "Confirmed",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
] as const;

/** Order tracking stepper — vertical on mobile, horizontal from `sm`. `current` is the 0-based active step. */
export function OrderStatusStepper({
  current,
  steps = TRACKING_STEPS,
}: {
  current: number;
  steps?: readonly string[];
}) {
  return (
    <ol className="flex flex-col gap-5 sm:flex-row sm:gap-0">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li
            key={label}
            className="relative flex items-center gap-3 sm:flex-1 sm:flex-col sm:gap-2 sm:text-center"
          >
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  "absolute -top-5 left-[15px] h-5 w-0.5 sm:top-[15px] sm:left-[calc(-50%+16px)] sm:h-0.5 sm:w-[calc(100%-32px)]",
                  done || active ? "bg-primary" : "bg-neutral-200",
                )}
              />
            )}
            <span
              aria-current={active ? "step" : undefined}
              className={cn(
                "relative flex size-8 shrink-0 items-center justify-center rounded-full border-2 f1-b",
                done && "border-primary bg-primary text-white",
                active && "border-primary bg-white text-primary",
                !done && !active && "border-neutral-200 bg-white text-text-muted",
              )}
            >
              {done ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn("b2-s", !done && !active && "text-text-muted")}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
