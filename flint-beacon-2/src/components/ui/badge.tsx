import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * v2.1 Badge — 6 variants + 2 sizes
 *
 * default: Neutral fill — categories, labels
 * outline: Border only — secondary labels
 * success: Green status — completed, passing, positive
 * warning: Yellow status — pending, needs review, caution
 * danger: Red status — needs attention, failing, urgent
 * status: (legacy) Colored via className — use success/warning/danger instead
 */
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:pointer-events-none transition-colors overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-secondary text-secondary-foreground",
        outline:
          "border-border text-foreground bg-transparent",
        success:
          "border-transparent bg-status-green/10 text-status-green",
        warning:
          "border-transparent bg-status-yellow/15 text-status-yellow",
        danger:
          "border-transparent bg-status-red/10 text-status-red",
        status:
          "border-transparent",
      },
      size: {
        default: "px-2 py-0.5 text-xs gap-1 [&>svg]:size-3",
        sm: "px-1.5 py-0 text-[10px] gap-0.5 [&>svg]:size-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      data-size={size}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
