"use client";

import React from "react";
import { notFound, useParams } from "next/navigation";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { ProductDetailPage } from "@/components/ui/product-detail-page";
import ProductCard from "@/components/ProductCard";
import { Tag, ShieldCheck, Zap, Globe, Package } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetailPageWrapper() {
  const params = useParams();
  const id = params.id as string;
  const product = products.find((p) => p.id === id);

  const { addToCart } = useCart();

  if (!product) {
    return notFound();
  }

  // Map existing product to new component format
  const mappedProduct = {
    name: product.name,
    price: product.price,
    shippingCost: 0, // Default to free for demo
    currency: "$",
    images: product.images.length > 0 ? product.images : [product.image],
    description: product.description,
    category: product.category,
    tags: [
      { label: "Certified Eco", icon: LeafIcon },
      { label: "25Y Warranty", icon: ShieldCheck },
      { label: "Premium Build", icon: Zap },
      { label: "Global Shipping", icon: Globe },
    ],
  };

  // Static seller info for now as it's not in lib/products
  const seller = {
    name: "Greenergy Official Store",
    avatarUrl: "/logo.png",
    rating: 4.9,
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: product.category, href: `/products?category=${encodeURIComponent(product.category)}` },
    { label: product.name, href: "#" },
  ];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success("Added to cart", {
      description: `${product.name} has been added to your energy setup.`,
    });
  };

  // Find similar products
  const similarProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="bg-[#272727] min-h-screen">
      <ProductDetailPage 
        product={mappedProduct}
        seller={seller}
        breadcrumbs={breadcrumbs}
        onAddToCart={handleAddToCart}
      />
      
      {/* Related Products Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-32">
        <div className="flex flex-col gap-2 mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-[#EFFFFB] tracking-tighter">You Might Also Like</h2>
          <p className="text-[#EFFFFB]/40 text-sm font-bold uppercase tracking-widest">More from our {product.category} collection</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {similarProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {similarProducts.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-[#EFFFFB]/10 rounded-3xl">
              <Package className="mx-auto size-12 text-[#EFFFFB]/20 mb-4" />
              <p className="text-[#EFFFFB]/40 font-bold uppercase tracking-widest">No similar products found</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function LeafIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C10.7 14.4 12 14 15 12c-2 3-1 4-2 6-1 2-5 3-8 3h-3Z" />
    </svg>
  );
}
