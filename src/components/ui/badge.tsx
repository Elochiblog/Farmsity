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
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-[11px] leading-5 font-semibold whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:ring-primary/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-white",
        secondary: "bg-primary-light text-primary",
        outline: "border-stroke bg-white text-text",
        success: "bg-success-light text-success",
        warning: "bg-warning-light text-gold-dark",
        info: "bg-info-light text-info",
        error: "bg-error-light text-error",
        neutral: "bg-muted text-ts",
        gold: "bg-gold-light text-gold-dark",
        verified: "border-primary/20 bg-primary-light text-primary",
        destructive: "bg-error text-white",
        ghost: "[a&]:hover:bg-primary-light",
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
