
"use client";

import React from 'react';
import Image from 'next/image';

export const ProductAbout = () => {
  return (
    <section id="product" className="py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square overflow-hidden rounded-[3rem]">
          <Image 
            src="https://picsum.photos/seed/bliz4/800/800" 
            alt="Bliz Freshness" 
            fill
            className="object-cover"
            data-ai-hint="soda bubbles"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground">The Story</h2>
            <h3 className="text-5xl font-black tracking-tight leading-none">CRAFTED FOR THE<br/>CURIOUS MIND.</h3>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Bliz was born from a simple realization: functional drinks don't have to be boring, and classic flavors don't have to be unhealthy. We spent two years perfecting a base that uses prebiotics and electrolytes to fuel your day while keeping the fizz and fun of a premium soda.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8 border-t">
            <div className="space-y-1">
              <span className="text-3xl font-black">100%</span>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Natural Flavors</p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black">0g</span>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Artificial Sugar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
