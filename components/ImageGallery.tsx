"use client";

import React, { useState, useRef, MouseEvent } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  
  const imgContainerRef = useRef<HTMLDivElement>(null);

  // Zoom on hover logic
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!imgContainerRef.current) return;
    
    setIsZooming(true);
    
    // Get dimensions and cursor position relative to container
    const { left, top, width, height } = imgContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2.5)", // The zoom level
    });
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
    setZoomStyle({
      transform: "scale(1)",
    });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
              activeIndex === idx
                ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                : "border-white/10 hover:border-emerald-500/50"
            } bg-[#0a120d]`}
            aria-label={`View image ${idx + 1}`}
          >
            <Image
              src={img}
              alt={`${productName} thumbnail ${idx + 1}`}
              fill
              className="object-contain p-2"
              sizes="80px"
            />
          </button>
        ))}
      </div>

      {/* Main image with zoom */}
      <div className="flex-1 relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a120d] to-[#111f14] overflow-hidden group h-[300px] md:h-[500px]">
        <div 
          ref={imgContainerRef}
          className="absolute inset-0 cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={(e) => handleMouseMove(e)}
        >
          {/* Base image */}
          <Image
            src={images[activeIndex]}
            alt={productName}
            fill
            priority
            className={`object-contain p-8 transition-transform duration-200 ease-out ${isZooming ? 'opacity-0' : 'opacity-100'}`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          
          {/* Zoomed image overlay */}
          <div 
            className={`absolute inset-0 pointer-events-none transition-opacity duration-200 ${isZooming ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image
              src={images[activeIndex]}
              alt={`${productName} zoomed`}
              fill
              priority
              className="object-contain p-8"
              style={zoomStyle}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
        
        {/* Helper text overlay */}
        <div className="absolute top-4 right-4 rounded-full bg-black/50 backdrop-blur-md px-3 py-1.5 text-xs text-white/70 flex items-center gap-1.5 opacity-100 transition-opacity group-hover:opacity-0 pointer-events-none">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
          </svg>
          Hover to zoom
        </div>
      </div>
    </div>
  );
}
