"use client";

import { ProductDetailPage, ProductDetailPageProps } from "@/components/ui/product-detail-page";
import { Tag, Ruler, Users, Info, ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mock data
const demoProps: ProductDetailPageProps = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Solar Energy", href: "#" },
    { label: "Eco Bomber Jacket", href: "#" },
  ],
  product: {
    name: "Sustainable Eco-Fiber Bomber Jacket",
    price: 89.99,
    shippingCost: 5.00,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ce7526ed1?w=1200&auto=format&fit=crop&q=80",
    ],
    description: "Crafted from 100% recycled ocean plastic and organic cotton, this bomber jacket represents the pinnacle of sustainable fashion. Windproof, water-resistant, and featuring a thermal lining made from discarded green energy turbine insulation materials. High performance meets ethical manufacturing.",
    category: "Sustainable Apparel",
    tags: [
      { label: "Recycled", icon: Tag },
      { label: "Tailored Fit", icon: Ruler },
      { label: "Unisex", icon: Users },
      { label: "Carbon Neutral", icon: Info },
    ],
  },
  seller: {
    name: "Greenergy Fashion Lab",
    avatarUrl: "https://i.pravatar.cc/150?u=green",
    rating: 4.8,
  },
};

export default function ProductPageDemo() {
  const relatedImages = [
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80",
  ];

  return (
    <div className="bg-[#272727] min-h-screen">
        <header className="p-6 border-b border-[#EFFFFB]/10 flex items-center justify-between sticky top-0 bg-[#272727]/80 backdrop-blur-xl z-50">
            <Link href="/demo" className="flex items-center gap-2 text-[#EFFFFB]/60 hover:text-[#50D890] transition-colors font-bold uppercase tracking-widest text-xs">
                <ArrowLeft className="size-4" />
                Back to Demos
            </Link>
            <h1 className="text-[#EFFFFB] font-black tracking-tighter text-xl">Product Detail Preview</h1>
            <div className="w-20" /> {/* Spacer */}
        </header>

        <div className="py-12">
            <ProductDetailPage 
                product={demoProps.product}
                seller={demoProps.seller}
                breadcrumbs={demoProps.breadcrumbs}
            />
            
            {/* "You might also like" section */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 pb-32">
                <h2 className="text-3xl font-black text-[#EFFFFB] tracking-tighter mb-10">Complementary Gear</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {relatedImages.map((src, i) => (
                         <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl border border-[#EFFFFB]/10 bg-[#EFFFFB]/5">
                            <img 
                              src={src} 
                              alt="Related item"
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#272727] to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-[10px] font-bold text-[#EFFFFB] uppercase tracking-widest">Eco Collection 2026</p>
                            </div>
                         </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
}
