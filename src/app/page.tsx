
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/navbar';
import { ParallaxSequence } from '@/components/parallax-sequence';
import { LoadingOverlay } from '@/components/loading-overlay';
import { VariantNav } from '@/components/variant-nav';
import { VARIANTS, REVIEWS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Facebook, Droplets, ShieldCheck, Zap, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NutritionFacts } from '@/components/sections/nutrition-facts';
import { FAQSection } from '@/components/sections/faq-section';
import { LocationSection } from '@/components/sections/location-section';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [variantIndex, setVariantIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentVariant = VARIANTS[variantIndex];
  const waterAdImage = PlaceHolderImages.find(img => img.id === 'water-ad-bg');

  useEffect(() => {
    const handleScroll = () => {
      const viewportHeight = window.innerHeight;
      const animationDuration = viewportHeight * 2;
      const progress = window.scrollY / animationDuration;
      
      setScrollProgress(Math.min(1, progress));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeVariant = useCallback((newIndex: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setVariantIndex(newIndex);
      setIsTransitioning(false);
    }, 500);
  }, []);

  const nextVariant = () => {
    const next = (variantIndex + 1) % VARIANTS.length;
    changeVariant(next);
  };

  const prevVariant = () => {
    const prev = (variantIndex - 1 + VARIANTS.length) % VARIANTS.length;
    changeVariant(prev);
  };

  return (
    <div className="relative min-h-[500vh]">
      <LoadingOverlay progress={loadingProgress} visible={isLoading} />
      
      <Navbar />

      <ParallaxSequence 
        pattern={currentVariant.sequenceUrlPattern}
        frameCount={currentVariant.frameCount}
        scrollProgress={scrollProgress}
        onLoadProgress={setLoadingProgress}
        onLoaded={() => setTimeout(() => setIsLoading(false), 800)}
      />

      {/* Hero Section */}
      <section className="relative h-[300vh] w-full z-10">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 md:pl-16 md:pr-24 overflow-hidden">
          <div className={cn(
            "max-w-3xl w-full flex flex-col items-start text-left transition-all duration-700 transform",
            isTransitioning ? "opacity-0 -translate-x-12 scale-95" : "opacity-100 translate-x-0 scale-100",
            scrollProgress > 0.6 ? "opacity-0 translate-y-[-20px] pointer-events-none" : "opacity-100 translate-y-0"
          )}>
            <div className="space-y-0">
              <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter leading-[0.8] m-0 p-0 text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                BLIZ
              </h1>
              <div className="flex items-baseline gap-4 md:mt-[-0.5rem]">
                <h2 className="text-4xl md:text-8xl font-black tracking-tighter leading-none text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  BIGSTAR
                </h2>
                <span className="text-3xl md:text-5xl font-black opacity-80 text-white drop-shadow-lg">1L</span>
              </div>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.8em] font-black text-white/70 pt-8 md:pt-14">
                Packaged drinking water
              </p>
            </div>
          </div>

          {/* Variant Navigation (Floating Right) */}
          {!isLoading && (
            <div className={cn(
              "transition-opacity duration-500",
              scrollProgress > 0.5 ? "opacity-0 pointer-events-none" : "opacity-100"
            )}>
              <VariantNav 
                currentIndex={variantIndex}
                total={VARIANTS.length}
                onNext={nextVariant}
                onPrev={prevVariant}
                themeColor={currentVariant.themeColor}
              />
            </div>
          )}

          {/* Bottom Social Icons */}
          <div className={cn(
            "absolute bottom-12 left-12 flex gap-10 z-40 transition-opacity duration-500",
            scrollProgress > 0.7 ? "opacity-0" : "opacity-100"
          )}>
            <Twitter className="w-5 h-5 text-white/50 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-white/50 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 text-white/50 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </section>

      {/* Below the Fold Content */}
      <div className="relative z-20 bg-background shadow-[0_-100px_200px_rgba(0,0,0,0.7)]">
        
        {/* Drinking Water Advertisement Section */}
        <section id="product" className="relative py-40 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image 
              src={waterAdImage?.imageUrl || "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"} 
              alt="Pristine Water"
              fill
              className="object-cover opacity-20 dark:opacity-10 scale-110"
              data-ai-hint="mountain lake"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-12">
                <div className="space-y-4">
                  <h2 className="text-sm uppercase tracking-[0.6em] text-primary font-bold">The Gold Standard</h2>
                  <h3 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-foreground">
                    PURE BY NATURE.<br/>
                    <span className="text-primary/40">REFINED BY BLIZ.</span>
                  </h3>
                </div>
                
                <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                  Not all water is created equal. Bliz BigStar is a testament to purity—harvested from our own property's pristine ground water and enhanced with the precision of modern science.
                </p>

                <div className="grid sm:grid-cols-3 gap-8 pt-8">
                  {[
                    { icon: <Droplets className="w-8 h-8 text-primary" />, label: 'Own Farm Ground Water', sub: 'Pristine Source' },
                    { icon: <ShieldCheck className="w-8 h-8 text-primary" />, label: '7-Step Filter', sub: 'Triple Purified' },
                    { icon: <Zap className="w-8 h-8 text-primary" />, label: 'TDS Level', sub: 'Mineral Rich' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-3">
                      <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg leading-tight">{item.label}</h4>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/20 rounded-[4rem] blur-3xl group-hover:bg-primary/30 transition-all duration-1000 opacity-20" />
                <div className="relative aspect-[4/5] w-full rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl">
                   <Image 
                    src="https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/Whisk_612d240d3513d4eab774c429ed75ea5bdr%20(1).png" 
                    alt="The BigStar Bottle"
                    fill
                    className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                    data-ai-hint="water bottle"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12">
                    <p className="text-white/60 text-xs uppercase tracking-[0.3em] font-bold mb-2">Signature Experience</p>
                    <h4 className="text-4xl font-black text-white tracking-tight">CRISP. COLD. CLEAR.</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <NutritionFacts />
        
        <LocationSection />
        
        <section id="reviews" className="py-32 px-6 bg-background">
          <div className="max-w-7xl mx-auto">
             <div className="mb-20 text-center">
              <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">Endorsements</h2>
              <h3 className="text-6xl font-black tracking-tight uppercase">Hydration Redefined.</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {REVIEWS.map((review) => (
                <div key={review.id} className="bg-card p-12 rounded-[4rem] border shadow-xl hover:-translate-y-2 transition-transform">
                  <div className="flex gap-2 mb-8">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <div key={star} className={cn("w-5 h-5 rounded-full", star < review.rating ? "bg-primary" : "bg-muted")} />
                    ))}
                  </div>
                  <p className="text-2xl font-medium leading-relaxed mb-10 italic">"{review.text}"</p>
                  <p className="text-sm uppercase tracking-[0.2em] font-black opacity-60">— {review.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQSection />

        <section id="contact" className="py-40 bg-primary text-primary-foreground px-6 rounded-t-[8rem]">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h3 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">GET IN<br/>TOUCH.</h3>
            <p className="text-xl opacity-70 max-w-xl mx-auto font-light">
              For wholesale distribution, corporate orders, or any inquiries about our products, please reach out to us.
            </p>
            
            <div className="grid md:grid-cols-2 gap-12 pt-12">
              <div className="space-y-4">
                <div className="flex justify-center items-center gap-2">
                  <Mail className="w-4 h-4 opacity-40" />
                  <p className="text-xs uppercase tracking-[0.4em] font-black opacity-40">Email Us</p>
                </div>
                <a 
                  href="mailto:anuenterprise@gmail.com" 
                  className="text-2xl md:text-3xl font-black hover:opacity-70 transition-opacity block underline underline-offset-8 decoration-2 break-all"
                >
                  anuenterprise@gmail.com
                </a>
              </div>
              <div className="space-y-4">
                <div className="flex justify-center items-center gap-2">
                  <Phone className="w-4 h-4 opacity-40" />
                  <p className="text-xs uppercase tracking-[0.4em] font-black opacity-40">Call Us</p>
                </div>
                <div className="flex flex-col gap-2">
                  <a 
                    href="tel:+919176656103" 
                    className="text-3xl md:text-4xl font-black hover:opacity-70 transition-opacity block"
                  >
                    +91 91766 56103
                  </a>
                  <a 
                    href="tel:+919176656108" 
                    className="text-3xl md:text-4xl font-black hover:opacity-70 transition-opacity block"
                  >
                    +91 91766 56108
                  </a>
                </div>
              </div>
            </div>
            
            <div className="pt-20">
              <div className="inline-block p-8 border-2 border-primary-foreground/20 rounded-[3rem]">
                <p className="text-sm font-bold uppercase tracking-widest">Anu Enterprises</p>
                <p className="text-xs opacity-60 mt-1">Naduveerapattu, Somangalam, Chennai - 600133</p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
