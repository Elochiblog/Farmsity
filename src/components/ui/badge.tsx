import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * Pills / chips / status badges.
 * Status colours map to order states: success=DELIVERED, warning=IN TRANSIT,
 * info=CONFIRMED, error=ISSUE. "verified" is the Farmsity Verified chip.
 */
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-[11px] leading-5 font-semibold whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-ring/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-border bg-white text-foreground",
        success: "bg-success-light text-success",
        warning: "bg-warning-light text-warning-dark",
        info: "bg-info-light text-info-dark",
        error: "bg-error-light text-error-dark",
        neutral: "bg-neutral-100 text-neutral-600",
        gold: "bg-gold-light text-gold-dark",
        verified: "border-primary-200 bg-primary-light text-primary",
        destructive: "bg-destructive text-white",
        ghost: "[a&]:hover:bg-accent",
        link: "text-primary underline-offset-4 [a&]:hover:underline",
      },
      caps: {
        true: "tracking-wide uppercase",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  caps,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant, caps }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
