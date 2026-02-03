
"use client";

import React from 'react';
import Image from 'next/image';
import { VARIANTS } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';

export const ProductAbout = () => {
  const variantImages = [
    PlaceHolderImages.find(img => img.id === 'hero-water'),
    PlaceHolderImages.find(img => img.id === 'hero-grape'),
    PlaceHolderImages.find(img => img.id === 'hero-cherry'),
  ];

  return (
    <section id="product" className="py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="text-center space-y-4">
          <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground">The Collection</h2>
          <h3 className="text-5xl font-black tracking-tight leading-none">CRAFTED FOR QUALITY.</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          {VARIANTS.map((variant, index) => (
            <div key={variant.id} className="group relative flex flex-col items-center">
              {/* Product Image - Pops up on hover */}
              <div className="relative z-10 w-48 h-64 md:w-56 md:h-72 transition-all duration-500 ease-out transform group-hover:-translate-y-16 group-hover:scale-110">
                <Image 
                  src={variantImages[index]?.imageUrl || "https://picsum.photos/seed/bottle/400/400"} 
                  alt={variant.name}
                  fill
                  className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                  data-ai-hint={variantImages[index]?.imageHint || "soda bottle"}
                />
              </div>

              {/* Card Container - Using the blue radial gradient inspired by the image */}
              <div 
                className="w-full mt-[-80px] pt-24 pb-10 px-8 rounded-[2.5rem] text-center shadow-2xl transition-all duration-500 flex flex-col items-center gap-6 bg-[radial-gradient(circle_at_center,_#b0f0ff_0%,_#0080ff_40%,_#003366_100%)] border border-white/20 relative overflow-hidden"
              >
                {/* Subtle texture overlay to match image veining */}
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                
                <div className="space-y-2 relative z-10">
                  <h4 className="text-2xl font-black tracking-tight text-white drop-shadow-md">
                    {variant.name}
                  </h4>
                  <p className="text-[10px] text-white/90 leading-relaxed px-2 font-medium">
                    {variant.description}
                  </p>
                </div>

                <div className="text-2xl font-black text-white relative z-10 drop-shadow-sm">
                  {variant.price}
                </div>

                <div className="flex items-center justify-between w-full gap-4 relative z-10">
                  <div className="flex items-center gap-2 text-white">
                    <button className="p-1 hover:bg-white/20 rounded-full transition-colors">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-sm">1</span>
                    <button className="p-1 hover:bg-white/20 rounded-full transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <Button 
                    className="flex-1 rounded-full bg-white text-black hover:bg-white/90 font-bold uppercase text-[10px] tracking-widest py-6 border-none shadow-lg transition-transform active:scale-95"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
