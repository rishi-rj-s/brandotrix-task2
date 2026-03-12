"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function Navbar() {
  const { cartCount } = useCart();
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#50D890]/20 bg-[#272727]/80 backdrop-blur-xl shadow-lg shadow-black/20">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#272727]/50 overflow-hidden shadow-lg shadow-[#50D890]/10 transition-all duration-300 group-hover:shadow-[#50D890]/20 group-hover:scale-105 border border-[#EFFFFB]/10">
            <Image
              src="/logo.png"
              alt="Greenergy Logo"
              width={40}
              height={40}
              className="object-cover h-full w-full"
            />
          </div>
          <span className="text-lg font-bold text-[#EFFFFB] tracking-tight">
            Green<span className="text-[#50D890]">ergy</span>
          </span>
        </Link>

        {/* Navigation links */}
        <div className="flex items-center gap-1">
          <Link
            href="/"
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              pathname === "/"
                ? "bg-[#50D890]/15 text-[#50D890]"
                : "text-[#EFFFFB]/60 hover:bg-[#EFFFFB]/5 hover:text-[#EFFFFB]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/products"
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              pathname === "/products"
                ? "bg-[#50D890]/15 text-[#50D890]"
                : "text-[#EFFFFB]/60 hover:bg-[#EFFFFB]/5 hover:text-[#EFFFFB]"
            }`}
          >
            Products
          </Link>

          <Link
            href="/cart"
            id="cart-link"
            className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              pathname === "/cart"
                ? "bg-[#50D890]/15 text-[#50D890]"
                : "text-[#EFFFFB]/60 hover:bg-[#EFFFFB]/5 hover:text-[#EFFFFB]"
            }`}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
              />
            </svg>
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#4F98CA] px-1.5 text-[11px] font-bold text-[#EFFFFB] shadow-lg shadow-[#4F98CA]/30 animate-[scaleIn_0.2s_ease-out]">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
