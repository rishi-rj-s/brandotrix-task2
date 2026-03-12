"use client"

import * as React from "react"
import { Star, Quote } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export interface TestimonialProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  role: string
  company?: string
  testimonial: string
  rating?: number
  image?: string
}

const Testimonial = React.forwardRef<React.ComponentRef<"div">, TestimonialProps>(
  ({ name, role, company, testimonial, rating = 5, image, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-3xl border border-[#EFFFFB]/10 bg-[#EFFFFB]/[0.02] p-8 transition-all hover:bg-[#EFFFFB]/[0.04] hover:border-[#50D890]/20 group",
          className
        )}
        {...props}
      >
        <div className="absolute right-6 top-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12 opacity-10">
          <Quote size={56} className="text-[#50D890]" />
        </div>

        <div className="flex flex-col gap-6 justify-between h-full relative z-10">
          {rating > 0 && (
            <div className="flex gap-1.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={14}
                  className={cn(
                    "transition-all duration-300",
                    index < rating
                      ? "fill-[#50D890] text-[#50D890] drop-shadow-[0_0_8px_rgba(80,216,144,0.3)]"
                      : "fill-[#EFFFFB]/10 text-[#EFFFFB]/10"
                  )}
                />
              ))}
            </div>
          )}

          <p className="text-lg text-[#EFFFFB]/70 leading-relaxed italic pr-4">
            "{testimonial}"
          </p>

          <div className="flex items-center gap-4 pt-4 border-t border-[#EFFFFB]/5">
            {image && (
              <Avatar className="h-12 w-12 border border-[#EFFFFB]/10">
                <AvatarImage src={image} alt={name} className="object-cover" />
                <AvatarFallback className="bg-[#50D890]/10 text-[#50D890] font-bold">{name[0]}</AvatarFallback>
              </Avatar>
            )}

            <div className="flex flex-col">
              <h3 className="font-bold text-[#EFFFFB] tracking-tight">{name}</h3>
              <p className="text-xs font-semibold text-[#4F98CA] uppercase tracking-widest">
                {role}
                {company && (
                  <span className="text-[#EFFFFB]/30 ml-2">@ {company}</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
)
Testimonial.displayName = "Testimonial"

export { Testimonial }
