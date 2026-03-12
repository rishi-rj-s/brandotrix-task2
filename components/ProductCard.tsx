"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";
import Link from "next/link";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    toast.success("Added to cart", {
      description: `${product.name} has been added to your energy setup.`,
    });
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EFFFFB]/10 bg-[#272727] shadow-lg transition-all duration-300 hover:shadow-[#50D890]/10 hover:shadow-2xl hover:-translate-y-1">
      <Link href={`/products/${product.id}`} className="contents">
        {/* Category badge */}
        <span className="absolute top-3 left-3 z-10 rounded-full bg-[#4F98CA]/20 px-3 py-1 text-xs font-medium text-[#4F98CA] backdrop-blur-sm border border-[#4F98CA]/20">
          {product.category}
        </span>

        {/* Product image */}
        <div className="relative h-56 w-full overflow-hidden bg-[#EFFFFB]/5">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Shine overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#EFFFFB]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-3 p-5 pb-0">
          <h3 className="text-lg font-semibold text-[#EFFFFB] leading-snug group-hover:text-[#50D890] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-[#EFFFFB]/60 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </Link>

      {/* Button section (kept outside link so clicking button doesn't navigate) */}
      <div className="px-5 pb-5 mt-auto pt-4 flex items-end justify-between">
        <div>
          <span className="text-2xl font-bold text-[#50D890]">
            ${product.price.toLocaleString()}
          </span>
        </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleAddToCart}
            className={`relative cursor-pointer overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              added
                ? "bg-[#50D890] text-[#272727] shadow-lg shadow-[#50D890]/30"
                : "bg-[#50D890]/15 text-[#50D890] hover:bg-[#50D890] hover:text-[#272727] hover:shadow-lg hover:shadow-[#50D890]/25"
            }`}
          >
            <span
              className={`flex items-center gap-2 transition-transform duration-300 ${
                added ? "scale-105" : ""
              }`}
            >
              {added ? (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Added!
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                    />
                  </svg>
                  Add to Cart
                </>
              )}
            </span>
          </button>
        </div>
      </div>
  );
}
