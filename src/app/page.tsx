"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/navbar';
import { ParallaxSequence } from '@/components/parallax-sequence';
import { LoadingOverlay } from '@/components/loading-overlay';
import { VariantNav } from '@/components/variant-nav';
import { VARIANTS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Facebook, Droplets, ShieldCheck, Zap } from 'lucide-react';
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
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 md:px-24 overflow-hidden">
          <div className={cn(
            "max-w-xs w-full flex flex-col items-start text-left transition-all duration-700 transform",
            isTransitioning ? "opacity-0 -translate-x-12 scale-95" : "opacity-100 translate-x-0 scale-100",
            scrollProgress > 0.6 ? "opacity-0 translate-y-[-20px] pointer-events-none" : "opacity-100 translate-y-0"
          )}>
            <div className="space-y-1 mb-4">
              <h1 className="text-2xl md:text-3xl font-black tracking-tighter leading-none m-0 p-0 text-white drop-shadow-2xl">
                {currentVariant.name}
              </h1>
              <p className="text-[7px] uppercase tracking-[0.4em] font-black text-white/70">
                {currentVariant.subtitle}
              </p>
            </div>
            
            <p className="text-[10px] text-white/80 leading-relaxed mb-6 max-w-[200px] backdrop-blur-md bg-black/10 p-4 rounded-[1rem] border border-white/10">
              {currentVariant.description}
            </p>
            
            <div className="flex gap-3">
              <Button 
                size="sm" 
                variant="outline" 
                className="rounded-full bg-transparent text-white border-white hover:bg-white hover:text-black px-4 py-2 text-[8px] font-bold uppercase tracking-widest transition-all"
              >
                Details
              </Button>
              <Button 
                size="sm" 
                className="rounded-full bg-white text-black hover:scale-105 px-4 py-2 text-[8px] font-bold uppercase tracking-widest transition-all border-none"
                style={{ backgroundColor: currentVariant.themeColor, color: '#000' }}
              >
                Shop
              </Button>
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
        <section id="ingredients" className="relative py-40 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image 
              src={waterAdImage?.imageUrl || "https://images.unsplash.com/photo-1559839914-17aae19cea9e?auto=format&fit=crop&q=80&w=2000"} 
              alt="Pristine Water"
              fill
              className="object-cover opacity-20 dark:opacity-10 scale-110"
              data-ai-hint="pristine lake"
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
                  Not all water is created equal. Bliz BigStar is a testament to purity—harvested from deep glacial aquifers and enhanced with the precision of modern science.
                </p>

                <div className="grid sm:grid-cols-3 gap-8 pt-8">
                  {[
                    { icon: <Droplets className="w-8 h-8 text-primary" />, label: 'Glacial Origin', sub: 'Pristine Source' },
                    { icon: <ShieldCheck className="w-8 h-8 text-primary" />, label: '7-Step Filter', sub: 'Triple Purified' },
                    { icon: <Zap className="w-8 h-8 text-primary" />, label: 'pH Balanced', sub: 'Enriched Ionic' },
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
              <h3 className="text-6xl font-black tracking-tight">GLOBAL REFRESHMENT REDEFINED.</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {[
                { author: 'Sarah J.', text: 'Finally a soda that doesn\'t make me feel guilty. BigStar is my daily go-to!', rating: 5 },
                { author: 'Mike D.', text: 'The grape flavor is incredible. Tastes just like my childhood but better ingredients.', rating: 5 },
                { author: 'Elena R.', text: 'Perfect carbonation level. The packaging looks premium and fits my aesthetic.', rating: 4 },
              ].map((review, i) => (
                <div key={i} className="bg-card p-12 rounded-[4rem] border shadow-xl hover:-translate-y-2 transition-transform">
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
          <div className="max-w-4xl mx-auto text-center space-y-16">
            <h3 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">JOIN THE<br/>REVOLUTION.</h3>
            <p className="text-2xl opacity-70 max-w-2xl mx-auto font-light">
              Experience exclusive drops and sustainable hydration. Get 15% off your first subscription.
            </p>
            <div className="flex flex-col md:flex-row gap-6 max-w-xl mx-auto">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="flex-1 bg-transparent border-b-2 border-primary-foreground/20 py-6 px-4 focus:border-primary-foreground outline-none text-2xl font-bold placeholder:text-primary-foreground/20 transition-colors"
              />
              <Button size="lg" variant="secondary" className="rounded-full px-16 py-10 text-xl font-black uppercase tracking-widest hover:scale-105 transition-transform">
                JOIN NOW
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
