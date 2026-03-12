"use client";

import * as React from "react";
import { 
  ChevronRight, 
  Star, 
  Tag, 
  Ruler, 
  Users, 
  Info, 
  Heart, 
  Share2, 
  ShoppingCart, 
  Send, 
  Camera,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Types
interface BreadcrumbItem {
  label: string;
  href: string;
}

interface ProductTag {
  label: string;
  icon?: React.ElementType;
}

interface Seller {
  name: string;
  avatarUrl: string;
  rating: number;
}

interface Product {
  name: string;
  price: number;
  shippingCost: number;
  currency: string;
  images: string[];
  description: string;
  tags: ProductTag[];
  category: string;
}

export interface ProductDetailPageProps {
  product: Product;
  seller: Seller;
  breadcrumbs: BreadcrumbItem[];
  onAddToCart?: () => void;
}

const StarRating = ({ rating, className }: { rating: number; className?: string }) => (
  <div className={cn("flex items-center gap-0.5", className)}>
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={cn(
          "h-4 w-4",
          i < Math.floor(rating) ? "text-[#50D890] fill-[#50D890]" : "text-[#EFFFFB]/20"
        )}
      />
    ))}
    <span className="ml-2 text-sm font-medium text-[#EFFFFB]/60">{rating.toFixed(1)}</span>
  </div>
);

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, seller, breadcrumbs, onAddToCart }) => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [isZooming, setIsZooming] = React.useState(false);
  const [zoomStyle, setZoomStyle] = React.useState<React.CSSProperties>({});
  const imgContainerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgContainerRef.current) return;
    setIsZooming(true);
    const { left, top, width, height } = imgContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2)",
    });
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
    setZoomStyle({ transform: "scale(1)" });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-4 bg-[#272727] text-[#EFFFFB]">
      {/* Breadcrumbs Navigation - Tightened */}
      <nav aria-label="Breadcrumb" className="flex items-center text-[10px] md:text-xs text-[#EFFFFB]/40 mb-4 overflow-x-auto whitespace-nowrap scrollbar-none opacity-60">
        {breadcrumbs.map((item, index) => (
          <React.Fragment key={index}>
            <a href={item.href} className="hover:text-[#50D890] transition-colors uppercase tracking-widest font-bold">{item.label}</a>
            {index < breadcrumbs.length - 1 && <ChevronRight className="h-3 w-3 mx-1 opacity-20" />}
          </React.Fragment>
        ))}
      </nav>

      {/* Header Area - Compact */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
           <Badge variant="secondary" className="bg-[#50D890]/10 text-[#50D890] border-[#50D890]/20 font-black text-[9px] uppercase tracking-[0.15em] px-2 py-0.5 rounded-lg">
             OFFICIAL PRODUCT
           </Badge>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl bg-[#EFFFFB]/5 hover:bg-[#EFFFFB]/10 hover:text-[#50D890]">
                <Heart className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl bg-[#EFFFFB]/5 hover:bg-[#EFFFFB]/10 hover:text-[#4F98CA]">
                <Share2 className="h-4 w-4" />
            </Button>
        </div>
      </div>

      {/* Main content grid - Optimized for Viewport */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image Gallery Section - Compressed */}
        <div className="lg:col-span-5 flex flex-col gap-4">
           <div className="relative group">
             <AnimatePresence mode="wait">
               <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EFFFFB]/5 bg-[#EFFFFB]/5"
                  ref={imgContainerRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onMouseEnter={(e) => handleMouseMove(e as any)}
               >
                  <Image
                      src={product.images[currentImageIndex]}
                      alt={product.name}
                      fill
                      priority
                      className={cn(
                        "object-cover w-full h-full transition-transform duration-200 ease-out",
                        isZooming ? "scale-[1.0]" : "scale-100"
                      )}
                      style={isZooming ? zoomStyle : {}}
                      sizes="(max-width: 768px) 100vw, 40vw"
                  />
               </motion.div>
             </AnimatePresence>
             
             <div className="absolute bottom-4 right-4 rounded-full bg-[#272727]/40 backdrop-blur-md px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] text-[#EFFFFB]/60 flex items-center gap-2 border border-[#EFFFFB]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
               <Maximize2 className="size-3 text-[#50D890]" />
               Zoom
             </div>
           </div>

           <div className="flex items-center justify-between px-2">
            <div className="flex gap-2">
                {product.images.map((_, index) => (
                <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    currentImageIndex === index 
                      ? "bg-[#50D890] w-8" 
                      : "bg-[#EFFFFB]/10 w-4 hover:bg-[#EFFFFB]/20"
                    )}
                />
                ))}
            </div>
            <Button variant="outline" size="sm" className="h-8 gap-2 rounded-lg border-[#EFFFFB]/5 bg-[#EFFFFB]/5 hover:bg-[#EFFFFB]/10 text-[10px] font-black uppercase tracking-widest text-[#4F98CA]">
                <Camera className="h-3.5 w-3.5" /> Similar
            </Button>
          </div>
        </div>

        {/* Product Details Section - High Info Density */}
        <div className="lg:col-span-7 flex flex-col h-full lg:pr-4">
          <Badge variant="outline" className="w-fit mb-3 border-[#4F98CA]/20 text-[#4F98CA]/60 font-black uppercase tracking-[0.2em] text-[9px] py-0.5">
            {product.category}
          </Badge>
          
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tighter text-[#EFFFFB] leading-none mb-3 uppercase">
            {product.name}
          </h1>
          
          <div className="mb-8 flex items-baseline gap-4">
            <span className="text-4xl md:text-5xl font-black text-[#50D890] tracking-tighter">{product.currency}{product.price}</span>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-[#EFFFFB]/30 uppercase tracking-[0.2em]">
                Fast Delivery Guaranteed
              </span>
              <span className="text-[10px] font-bold text-[#4F98CA] uppercase tracking-widest">
                + {product.currency}{product.shippingCost.toFixed(2)} Shipping
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Button 
              size="lg" 
              className="flex-[2] gap-3 rounded-xl bg-[#50D890] text-[#272727] font-black uppercase tracking-widest h-14 hover:scale-[1.01] active:scale-95 transition-all"
              onClick={onAddToCart}
            >
              <ShoppingCart className="h-5 w-5"/> Add To Cart
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="flex-1 gap-3 rounded-xl border-[#EFFFFB]/10 bg-[#EFFFFB]/5 text-[#EFFFFB]/60 font-black uppercase tracking-widest h-14 hover:bg-[#EFFFFB]/10 hover:text-[#EFFFFB]"
            >
              <Send className="h-5 w-5 text-[#4F98CA]"/> Chat
            </Button>
          </div>

          {/* Compressed Advantages Tags */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {product.tags.map((tag, index) => (
              <div key={index} className="flex items-center gap-2.5 p-2 rounded-lg bg-[#EFFFFB]/[0.02] border border-[#EFFFFB]/5 group hover:border-[#50D890]/10 transition-colors">
                <div className="p-1.5 rounded bg-[#EFFFFB]/5">
                  {tag.icon && <tag.icon className="h-3 w-3 text-[#50D890]" />}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#EFFFFB]/60">{tag.label}</span>
              </div>
            ))}
          </div>

          {/* Compressed Description Area */}
          <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-[#EFFFFB]/5 to-transparent border border-[#EFFFFB]/5">
            <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-[#50D890] mb-2">Specifications</h3>
            <p className="text-[#EFFFFB]/50 leading-relaxed text-xs lg:text-sm italic line-clamp-3">
              "{product.description}"
            </p>
          </div>
          
          {/* Compact Seller Badge */}
          <div className="mt-auto">
             <div className="flex justify-between items-center p-4 rounded-2xl bg-black/20 border border-[#EFFFFB]/5">
                <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border border-[#50D890]/20">
                        <AvatarImage src={seller.avatarUrl} alt={seller.name} />
                        <AvatarFallback className="bg-[#50D890]/5 text-[#50D890] font-bold text-xs">{seller.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <p className="text-xs font-black text-[#EFFFFB] uppercase tracking-widest">{seller.name}</p>
                        <StarRating rating={seller.rating} className="scale-75 origin-left" />
                    </div>
                </div>
                <Button variant="link" className="text-[#50D890] font-black text-[9px] uppercase tracking-widest h-fit p-0 hover:no-underline group">
                    Store
                    <ChevronRight className="ml-1 size-3 group-hover:translate-x-1 transition-transform" />
                </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
