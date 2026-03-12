import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring/70 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 active:scale-95 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#50D890] text-[#272727] shadow-sm shadow-[#50D890]/10 hover:bg-[#50D890]/90",
        destructive:
          "bg-[#4F98CA] text-[#EFFFFB] shadow-sm shadow-black/5 hover:bg-[#4F98CA]/90",
        outline:
          "border border-[#EFFFFB]/10 bg-transparent shadow-sm shadow-black/5 hover:bg-[#EFFFFB]/5 hover:text-[#EFFFFB]",
        secondary:
          "bg-[#4F98CA]/10 text-[#4F98CA] shadow-sm shadow-black/5 hover:bg-[#4F98CA]/20",
        ghost: "text-[#EFFFFB]/60 hover:bg-[#EFFFFB]/5 hover:text-[#EFFFFB]",
        link: "text-[#50D890] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-11 rounded-lg px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
