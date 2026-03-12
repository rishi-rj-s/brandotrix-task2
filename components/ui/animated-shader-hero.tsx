"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

// Types for component props
interface HeroProps {
  trustBadge?: {
    text: string;
    icons?: (string | React.ReactNode)[];
  };
  headline: {
    line1: string;
    line2: string;
  };
  subtitle: string;
  buttons?: {
    primary?: {
      text: string;
      onClick?: () => void;
      href?: string;
    };
    secondary?: {
      text: string;
      onClick?: () => void;
      href?: string;
    };
  };
  className?: string;
}

// Reusable Hero Component
const Hero: React.FC<HeroProps> = ({
  trustBadge,
  headline,
  subtitle,
  className = ""
}) => {
  return (
    <div className={`relative w-full h-screen overflow-hidden pt-16 flex items-center justify-center ${className}`}>
      {/* Cinematic Background Overlay - Refined for contrast */}
      <div className="absolute inset-0 z-0 bg-[#272727]/30 backdrop-blur-[2px] pointer-events-none" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center">
        <div className="flex flex-col items-center text-center space-y-10">
          
          {/* Trust Badge - Refined */}
          {trustBadge && (
             <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#EFFFFB]/5 border border-[#EFFFFB]/10 backdrop-blur-sm text-[#50D890] font-bold text-[11px] uppercase tracking-[0.3em] shadow-xl">
               <Sparkles size={14} className="fill-[#50D890] animate-pulse" />
               <span className="text-[#EFFFFB]/80">{trustBadge.text}</span>
             </div>
          )}

          {/* Headline - Elegant & Balanced */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#EFFFFB] tracking-tighter leading-[0.9] uppercase">
              {headline.line1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#50D890] via-[#EFFFFB] to-[#4F98CA]">
                {headline.line2}
              </span>
            </h1>
          </div>

          {/* Subtitle - Professional Manifesto Style */}
          <div className="max-w-3xl border-x border-[#EFFFFB]/10 px-8 py-2 relative">
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-[#50D890]/30" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-[#4F98CA]/30" />
            
            <p className="text-[#EFFFFB]/70 text-lg md:text-xl font-medium leading-[1.6] tracking-tight">
              {subtitle}
            </p>
          </div>

          {/* Action Area */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#50D890] to-[#4F98CA] rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
              <Link
                href="/products"
                className="relative inline-flex items-center gap-4 bg-[#EFFFFB] px-12 py-5 rounded-full text-lg font-black text-[#272727] transition-all duration-300 hover:bg-[#50D890] hover:text-[#272727] active:scale-95 uppercase tracking-tighter shadow-2xl"
              >
                Explore Products
                <ArrowRight className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            
            <Link 
              href="/products" 
              className="text-[#EFFFFB]/40 hover:text-[#EFFFFB] font-bold text-sm uppercase tracking-widest transition-colors flex items-center gap-2 group"
            >
              Learn More
              <div className="w-12 h-[1px] bg-[#EFFFFB]/20 group-hover:w-16 group-hover:bg-[#50D890] transition-all duration-500" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
