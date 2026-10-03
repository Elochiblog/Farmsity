import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * Farmsity button — brand variants from the Figma designs.
 *  default   → solid Farmsity Green ("Quick Shop", "Continue", "Track")
 *  secondary → light green panel, green text ("Standing Orders", "View Full Earnings")
 *  outline   → white with border, green text ("View all", "Review", "Details")
 *  gold      → Earth Gold accent CTA ("Try Planner", "Order Fresh Produce" on hero)
 *  inverse   → white outline on dark/green backgrounds ("How It Works" in hero)
 *  ghost / link / destructive → utility
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-btn-radius text-sm font-semibold whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-error/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:bg-primary-dark",
        secondary: "bg-primary-light text-primary hover:bg-primary/15",
        outline:
          "border border-stroke-strong bg-white text-primary hover:border-primary/20 hover:bg-primary-light",
        gold: "bg-gold text-white hover:bg-gold-dark",
        inverse: "border border-white/40 bg-white/10 text-white hover:bg-white/20",
        destructive: "bg-error text-white hover:bg-error/90 focus-visible:ring-error/20",
        ghost: "text-text hover:bg-muted",
        link: "h-auto px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 has-[>svg]:px-3.5",
        xs: "h-7 gap-1 rounded-md px-2.5 text-xs has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-6 text-base has-[>svg]:px-5",
        icon: "size-10",
        "icon-xs": "size-7 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  fullWidth,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
