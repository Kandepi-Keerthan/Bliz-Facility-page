
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/navbar';
import { ParallaxSequence } from '@/components/parallax-sequence';
import { LoadingOverlay } from '@/components/loading-overlay';
import { VariantNav } from '@/components/variant-nav';
import { VARIANTS, REVIEWS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Droplets, ShieldCheck, Zap, Mail, Phone, Package, ShoppingCart, CheckCircle2 } from 'lucide-react';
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
    window.addEventListener('scroll', handleScroll, { passive: true });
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

  // Helper to extract capacity/name for hero display
  const secondLineName = currentVariant.name.includes('BLIZ') 
    ? currentVariant.name.replace('BLIZ', 'BIGSTAR') 
    : currentVariant.name;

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
        <div className="sticky top-0 h-screen w-full flex flex-col justify-end pb-12 sm:pb-32 px-6 md:px-16 lg:pr-24 overflow-hidden">
          <div className={cn(
            "max-w-4xl w-full flex flex-col items-start text-left transition-all duration-700 transform",
            isTransitioning ? "opacity-0 -translate-x-12 scale-95" : "opacity-100 translate-x-0 scale-100",
            scrollProgress > 0.6 ? "opacity-0 translate-y-[-20px] pointer-events-none" : "opacity-100 translate-y-0",
            // Mobile specific positioning: slightly bottom/centered
            "max-sm:pb-8 max-sm:items-center max-sm:text-center max-sm:justify-end"
          )}>
            <div className="space-y-0">
              <h1 className="text-6xl sm:text-8xl md:text-[11rem] font-black tracking-tighter leading-[0.8] m-0 p-0 text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                BLIZ
              </h1>
              <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-2 sm:gap-4 md:mt-[-0.5rem] max-sm:items-center">
                <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-none text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  {secondLineName}
                </h2>
              </div>
              <p className="text-[8px] sm:text-[10px] md:text-xs uppercase tracking-[0.4em] sm:tracking-[0.8em] font-black text-white/70 pt-6 sm:pt-10 md:pt-14">
                Packaged drinking water
              </p>
            </div>
          </div>

          {/* Variant Navigation - Hidden on mobile */}
          {!isLoading && (
            <div className={cn(
              "hidden sm:block transition-opacity duration-500",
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
        </div>
      </section>

      {/* Below the Fold Content */}
      <div className="relative z-20 bg-background shadow-[0_-50px_100px_rgba(0,0,0,0.7)] sm:shadow-[0_-100px_200px_rgba(0,0,0,0.7)]">
        
        {/* Drinking Water Advertisement Section */}
        <section id="product" className="relative py-24 sm:py-40 overflow-hidden">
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
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image Container - First on Mobile */}
              <div className="relative group mt-8 lg:mt-0 order-1 lg:order-2">
                <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] sm:rounded-[4rem] blur-3xl group-hover:bg-primary/30 transition-all duration-1000 opacity-20" />
                <div className="relative aspect-[4/5] w-full rounded-[2rem] sm:rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl">
                   <Image 
                    src="https://nmvdkysrupsrqadnmcpg.supabase.co/storage/v1/object/public/product%20image/Whisk_612d240d3513d4eab774c429ed75ea5bdr%20(1).png" 
                    alt="The BigStar Bottle"
                    fill
                    className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                    data-ai-hint="water bottle"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 sm:from-black/60 to-transparent flex flex-col justify-end p-8 sm:p-12">
                    <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold mb-2">Signature Experience</p>
                    <h4 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">Crisp. Cold. Clear.</h4>
                  </div>
                </div>
              </div>

              {/* Text Content - Second on Mobile */}
              <div className="space-y-8 sm:space-y-12 order-2 lg:order-1">
                <div className="space-y-4">
                  <h2 className="text-[10px] sm:text-sm uppercase tracking-[0.4em] sm:tracking-[0.6em] text-primary font-bold">The Source</h2>
                  <h3 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-foreground uppercase">
                    Own Farm<br/>
                    <span className="text-primary/40">Ground Water.</span>
                  </h3>
                </div>
                
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
                  Not all water is created equal. Bliz is a testament to purity—harvested from our own property's pristine ground water and enhanced with the precision of modern science.
                </p>

                <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 pt-4 sm:pt-8">
                  {[
                    { icon: <Droplets className="w-6 h-6 sm:w-8 h-8 text-primary" />, label: 'Own Farm Source', sub: 'Ground Water' },
                    { icon: <ShieldCheck className="w-6 h-6 sm:w-8 h-8 text-primary" />, label: '7-Step Filter', sub: 'Triple Purified' },
                    { icon: <Zap className="w-6 h-6 sm:w-8 h-8 text-primary" />, label: 'TDS Level', sub: 'Mineral Rich' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2 sm:space-y-3">
                      <div className="w-12 h-12 sm:w-16 h-16 rounded-xl sm:rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-base sm:text-lg leading-tight">{item.label}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Packaging & Pricing Info Section - Centered Second Row */}
            <div className="mt-24 sm:mt-40 flex flex-wrap justify-center gap-8">
              {VARIANTS.map((variant) => (
                <div 
                  key={variant.id} 
                  className="relative group bg-card border border-white/5 rounded-[2.5rem] p-10 shadow-2xl transition-all duration-500 hover:border-primary/20 hover:-translate-y-2 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.35rem)] max-w-md"
                >
                  <div className="absolute top-8 right-8 text-primary opacity-20 group-hover:opacity-40 transition-opacity">
                    <Package className="w-12 h-12" />
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-black text-muted-foreground mb-2">{variant.subtitle}</h4>
                      <h5 className="text-3xl font-black tracking-tight uppercase">{variant.name}</h5>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-4 border-b border-white/5">
                        <span className="text-sm text-muted-foreground">Quantity Per Case</span>
                        <span className="text-lg font-black">{variant.caseInfo.bottlesPerCase} {variant.caseInfo.bottlesPerCase === 1 ? 'Unit' : 'Units'}</span>
                      </div>
                      <div className="flex items-center justify-between pb-4 border-b border-white/5">
                        <span className="text-sm text-muted-foreground">Price Per Case</span>
                        <span className="text-2xl font-black text-primary">{variant.caseInfo.pricePerCase}</span>
                      </div>
                      <div className="flex items-center justify-between pb-4 border-b border-white/5">
                        <span className="text-sm text-muted-foreground">Unit Price</span>
                        <span className="text-lg font-bold">{variant.price}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Availability</span>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className={cn("w-4 h-4", variant.caseInfo.availability === 'In Stock' ? "text-green-500" : "text-amber-500")} />
                          <span className={cn("text-xs font-black uppercase tracking-widest", variant.caseInfo.availability === 'In Stock' ? "text-green-500" : "text-amber-500")}>
                            {variant.caseInfo.availability}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Button asChild variant="outline" className="w-full h-14 rounded-full border-primary/20 hover:bg-primary hover:text-primary-foreground group-hover:border-primary transition-all font-black uppercase tracking-widest text-xs cursor-pointer">
                      <a href="tel:+919176656103">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Inquire Wholesale
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NutritionFacts />
        
        <LocationSection />
        
        <section id="reviews" className="py-24 sm:py-32 px-6 bg-background">
          <div className="max-w-7xl mx-auto">
             <div className="mb-12 sm:mb-20 text-center">
              <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.4em] sm:tracking-[0.5em] text-muted-foreground mb-4">Endorsements</h2>
              <h3 className="text-4xl sm:text-6xl font-black tracking-tight uppercase">Hydration Redefined.</h3>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
              {REVIEWS.map((review) => (
                <div key={review.id} className="bg-card p-8 sm:p-12 rounded-[2rem] sm:rounded-[4rem] border shadow-xl hover:-translate-y-2 transition-transform">
                  <div className="flex gap-2 mb-6 sm:mb-8">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <div key={star} className={cn("w-3 h-3 sm:w-5 h-5 rounded-full", star < review.rating ? "bg-primary" : "bg-muted")} />
                    ))}
                  </div>
                  <p className="text-lg sm:text-2xl font-medium leading-relaxed mb-8 sm:mb-10 italic">"{review.text}"</p>
                  <p className="text-[10px] sm:text-sm uppercase tracking-[0.2em] font-black opacity-60">— {review.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQSection />

        <section id="contact" className="py-24 sm:py-40 bg-primary text-primary-foreground px-6 rounded-t-[4rem] sm:rounded-t-[8rem]">
          <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-12">
            <h3 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none">GET IN<br/>TOUCH.</h3>
            <p className="text-lg sm:text-xl opacity-70 max-w-xl mx-auto font-light">
              For wholesale distribution, corporate orders, or any inquiries about our products, please reach out to us.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 sm:gap-12 pt-8 sm:pt-12">
              <div className="space-y-4">
                <div className="flex justify-center items-center gap-2">
                  <Mail className="w-4 h-4 opacity-40" />
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em] font-black opacity-40">Email Us</p>
                </div>
                <a 
                  href="mailto:anuenterprise@gmail.com" 
                  className="text-xl sm:text-2xl md:text-3xl font-black hover:opacity-70 transition-opacity block underline underline-offset-8 decoration-2 break-all"
                >
                  anuenterprise@gmail.com
                </a>
              </div>
              <div className="space-y-4">
                <div className="flex justify-center items-center gap-2">
                  <Phone className="w-4 h-4 opacity-40" />
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em] font-black opacity-40">Call Us</p>
                </div>
                <div className="flex flex-col gap-2">
                  <a 
                    href="tel:+919176656103" 
                    className="text-2xl sm:text-3xl md:text-4xl font-black hover:opacity-70 transition-opacity block"
                  >
                    +91 91766 56103
                  </a>
                  <a 
                    href="tel:+919176656108" 
                    className="text-2xl sm:text-3xl md:text-4xl font-black hover:opacity-70 transition-opacity block"
                  >
                    +91 91766 56108
                  </a>
                </div>
              </div>
            </div>
            
            <div className="pt-12 sm:pt-20">
              <div className="inline-block p-6 sm:p-8 border-2 border-primary-foreground/20 rounded-[2rem] sm:rounded-[3rem]">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-widest">Anu Enterprises</p>
                <p className="text-[10px] sm:text-xs opacity-60 mt-1">Naduveerapattu, Somangalam, Chennai - 600133</p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
