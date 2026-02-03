
"use client";

import React from 'react';
import Image from 'next/image';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { VARIANTS } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export const ProductAbout = () => {
  // Map placeholders to variants for visual consistency
  const variantImages = [
    PlaceHolderImages.find(img => img.id === 'hero-water'),
    PlaceHolderImages.find(img => img.id === 'hero-grape'),
    PlaceHolderImages.find(img => img.id === 'hero-cherry'),
  ];

  return (
    <section id="product" className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground">The Collection</h2>
          <h3 className="text-5xl font-black tracking-tight leading-none">CRAFTED FOR QUALITY.</h3>
        </div>

        <div className="relative px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {VARIANTS.map((variant, index) => (
                <CarouselItem key={variant.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div 
                    className={cn(
                      "group relative aspect-[4/5] overflow-hidden rounded-[4rem] border bg-card/50 backdrop-blur-sm p-8 flex flex-col items-center justify-between text-center transition-all duration-500 hover:shadow-2xl hover:border-primary/20",
                      // Apply floating animation with different delays for a natural look
                      index === 0 ? "animate-float" : index === 1 ? "animate-float [animation-delay:1s]" : "animate-float [animation-delay:2s]"
                    )}
                  >
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black tracking-tighter" style={{ color: variant.themeColor }}>
                        {variant.name}
                      </h4>
                      <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">
                        {variant.subtitle}
                      </p>
                    </div>

                    <div className="relative w-full aspect-square transition-transform duration-700 group-hover:scale-110">
                      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Image 
                        src={variantImages[index]?.imageUrl || "https://picsum.photos/seed/bottle/400/400"} 
                        alt={variant.name}
                        fill
                        className="object-contain animate-spin-slow"
                        data-ai-hint={variantImages[index]?.imageHint || "soda bottle"}
                      />
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs text-muted-foreground line-clamp-2 px-4">
                        {variant.description}
                      </p>
                      <div 
                        className="w-12 h-1 mx-auto rounded-full opacity-30"
                        style={{ backgroundColor: variant.themeColor }}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 w-full flex justify-between pointer-events-none">
              <CarouselPrevious className="pointer-events-auto h-12 w-12 rounded-full bg-background/80 border-2 border-primary/10 hover:bg-primary hover:text-primary-foreground transition-all" />
              <CarouselNext className="pointer-events-auto h-12 w-12 rounded-full bg-background/80 border-2 border-primary/10 hover:bg-primary hover:text-primary-foreground transition-all" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};
