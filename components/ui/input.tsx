import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border border-[#EFFFFB]/10 bg-[#272727]/50 px-3 py-2 text-sm text-[#EFFFFB] ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#EFFFFB] placeholder:text-[#EFFFFB]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#50D890]/30 focus-visible:border-[#50D890]/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
