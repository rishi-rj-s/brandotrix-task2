import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#50D890] text-[#272727] shadow hover:bg-[#50D890]/80",
        secondary:
          "border-transparent bg-[#4F98CA]/10 text-[#4F98CA] hover:bg-[#4F98CA]/20",
        destructive:
          "border-transparent bg-[#4F98CA] text-[#EFFFFB] shadow hover:bg-[#4F98CA]/80",
        outline: "text-[#EFFFFB] border-[#EFFFFB]/10 hover:bg-[#EFFFFB]/5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
