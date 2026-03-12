"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type TestimonialData = {
  id: string | number;
  name: string;
  role: string;
  company: string;
  image: string;
  testimonial: string;
};

interface TestimonialCardsProps {
  testimonials: TestimonialData[];
  className?: string;
}

const TestimonialCards = ({ testimonials, className }: TestimonialCardsProps) => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <div className={cn("w-full flex items-center justify-center", className)}>
      <div className="flex w-full items-center justify-center gap-2 max-w-7xl mx-auto px-4">
        {testimonials.map((item, idx) => (
          <div
            key={item.id}
            className="relative cursor-pointer overflow-hidden rounded-[2rem] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group border border-[#EFFFFB]/10 shadow-2xl"
            style={{
              width: expandedIndex === idx ? "32rem" : "6.5rem",
              height: "28rem",
            }}
            onMouseEnter={() => setExpandedIndex(idx)}
          >
            <img
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-transform duration-700",
                expandedIndex === idx ? "scale-105" : "scale-110 blur-[1px] grayscale-[0.3]"
              )}
              src={item.image}
              alt={item.name}
            />
            
            {/* Overlay */}
            <div className={cn(
              "absolute inset-0 transition-opacity duration-500",
              expandedIndex === idx 
                ? "bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100" 
                : "bg-black/40 opacity-100 group-hover:bg-black/20"
            )} />

            {/* Content for expanded card */}
            <div className={cn(
              "absolute inset-0 flex flex-col justify-end p-8 transition-all duration-500",
              expandedIndex === idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}>
              <p className="text-[#EFFFFB]/90 text-lg italic mb-6 leading-relaxed line-clamp-4">
                "{item.testimonial}"
              </p>
              <div>
                <h4 className="text-xl font-bold text-[#50D890]">{item.name}</h4>
                <p className="text-sm text-[#EFFFFB]/60 font-medium">
                  {item.role} @ <span className="text-[#4F98CA]">{item.company}</span>
                </p>
              </div>
            </div>

            {/* Content for collapsed card */}
            <div className={cn(
              "absolute inset-0 flex items-center justify-center p-4 transition-all duration-500",
              expandedIndex === idx ? "opacity-0 pointer-events-none" : "opacity-100"
            )}>
               <div className="w-10 h-10 rounded-full border-2 border-[#50D890]/30 overflow-hidden shrink-0 shadow-lg">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCards;
