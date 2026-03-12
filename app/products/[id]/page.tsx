"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import ImageGallery from "@/components/ImageGallery";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const product = products.find((p) => p.id === id);

  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) {
    return notFound();
  }

  // Find similar products (excluding current one)
  const similarProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);
  
  // If not enough in same category, just show random others
  if (similarProducts.length < 3) {
    const others = products
      .filter((p) => p.id !== product.id && !similarProducts.includes(p))
      .slice(0, 3 - similarProducts.length);
    similarProducts.push(...others);
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <main className="min-h-screen bg-[#060d09] pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="mb-8 flex text-sm text-gray-400">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            </li>
            <li><span className="text-gray-600">/</span></li>
            <li>
              <Link href="/products" className="hover:text-emerald-400 transition-colors">Products</Link>
            </li>
            <li><span className="text-gray-600">/</span></li>
            <li className="text-white font-medium" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        {/* Top section: Images & Core Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          {/* Gallery */}
          <div className="lg:sticky lg:top-24 h-fit">
            <ImageGallery images={product.images} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20 w-fit mb-4">
              {product.category}
            </span>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              {product.name}
            </h1>
            
            {/* Reviews summary anchor */}
            {product.reviews.length > 0 && (
              <a href="#reviews" className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity w-fit">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors underline underline-offset-4">
                  {product.reviews.length} Review{product.reviews.length !== 1 ? 's' : ''}
                </span>
              </a>
            )}

            <div className="text-4xl font-extrabold text-white mb-6">
              ${product.price.toLocaleString()}
            </div>

            <p className="text-base text-gray-300 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="space-y-4 mb-10 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                In Stock & Ready to Ship
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H18.75m-7.5-10.5H6.375c-.621 0-1.125.504-1.125 1.125v8.25c0 .621.504 1.125 1.125 1.125h7.5c.621 0 1.125-.504 1.125-1.125V7.875c0-.621-.504-1.125-1.125-1.125z" />
                </svg>
                Free Shipping Nationwide
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                10-Year Comprehensive Warranty
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full relative overflow-hidden rounded-xl px-8 py-4 text-base font-bold transition-all duration-300 ${
                added
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 scale-[0.98]"
                  : "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/25 hover:from-emerald-400 hover:to-green-500 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
              }`}
            >
              <span className={`flex justify-center items-center gap-2 transition-transform duration-300 ${added ? "scale-105" : ""}`}>
                {added ? (
                  <>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                    </svg>
                    Add to Cart — ${product.price.toLocaleString()}
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Specs Table */}
        <div className="mb-20 pt-16 border-t border-white/5">
          <h2 className="text-2xl font-bold text-white mb-8">Technical Specifications</h2>
          <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#0A120D]">
            <ul className="divide-y divide-white/5">
              {Object.entries(product.specs).map(([key, value]) => (
                <li key={key} className="flex flex-col sm:flex-row px-6 py-4 hover:bg-white/5 transition-colors">
                  <span className="w-full sm:w-1/3 text-sm font-medium text-gray-400 mb-1 sm:mb-0">{key}</span>
                  <span className="w-full sm:w-2/3 text-sm text-white">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="mb-20 pt-16 border-t border-white/5">
          <h2 className="text-2xl font-bold text-white mb-8">Customer Reviews</h2>
          {product.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f1a12] to-[#162016] p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                      {review.author[0]}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{review.author}</h4>
                      <p className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < review.rating ? "text-emerald-400" : "text-gray-700"}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed max-w-none">"{review.text}"</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 italic">No reviews yet for this product. Be the first to share your experience!</p>
          )}
        </div>

        {/* Similar Products */}
        <div className="pt-16 border-t border-white/5">
          <h2 className="text-2xl font-bold text-white mb-8">Similar Products</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
