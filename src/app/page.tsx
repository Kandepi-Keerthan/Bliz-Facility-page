
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/navbar';
import { ParallaxSequence } from '@/components/parallax-sequence';
import { LoadingOverlay } from '@/components/loading-overlay';
import { VariantNav } from '@/components/variant-nav';
import { VARIANTS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProductAbout } from '@/components/sections/product-about';
import { NutritionFacts } from '@/components/sections/nutrition-facts';
import { FAQSection } from '@/components/sections/faq-section';
import { Footer } from '@/components/footer';

export default function Home() {
  const [variantIndex, setVariantIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentVariant = VARIANTS[variantIndex];

  useEffect(() => {
    const handleScroll = () => {
      // Extended flow: Animation now completes over 1.5x the screen height
      // This makes the transition into the next section feel more integrated
      const viewportHeight = window.innerHeight;
      const progress = window.scrollY / (viewportHeight * 1.5);
      
      if (progress <= 1) {
        setScrollProgress(progress);
      } else {
        setScrollProgress(1);
      }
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
    <div className="relative min-h-[400vh]">
      <LoadingOverlay progress={loadingProgress} visible={isLoading} />
      
      <Navbar />

      <ParallaxSequence 
        pattern={currentVariant.sequenceUrlPattern}
        frameCount={currentVariant.frameCount}
        scrollProgress={scrollProgress}
        onLoadProgress={setLoadingProgress}
        onLoaded={() => setTimeout(() => setIsLoading(false), 800)}
      />

      {/* Hero Section with Extended Scroll Flow */}
      <section className="relative h-[150vh] w-full z-10">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 md:px-24 overflow-hidden">
          <div className={cn(
            "max-w-2xl w-full flex flex-col items-start text-left transition-all duration-700 transform",
            isTransitioning ? "opacity-0 -translate-x-12 scale-95" : "opacity-100 translate-x-0 scale-100",
            // Fade out the hero text as we scroll towards the next section
            scrollProgress > 0.6 ? "opacity-0 translate-y-[-20px]" : "opacity-100 translate-y-0"
          )}>
            <div className="space-y-4 mb-8">
              <h1 className="text-8xl md:text-[10rem] font-black tracking-tighter leading-none m-0 p-0 text-white drop-shadow-2xl">
                {currentVariant.name}
              </h1>
              <p className="text-sm md:text-xl uppercase tracking-[0.5em] font-light text-white/90">
                {currentVariant.subtitle}
              </p>
            </div>
            
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-12 max-w-lg backdrop-blur-md bg-black/20 p-8 rounded-[2rem] border border-white/10">
              {currentVariant.description}
            </p>
            
            <div className="flex flex-col md:flex-row gap-6">
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full bg-transparent text-white border-white border-2 hover:bg-white hover:text-black px-12 py-8 text-lg font-bold uppercase tracking-widest transition-all"
              >
                Explore Details
              </Button>
              <Button 
                size="lg" 
                className="rounded-full bg-white text-black hover:scale-105 px-12 py-8 text-lg font-bold uppercase tracking-widest transition-all border-none"
                style={{ backgroundColor: currentVariant.themeColor, color: '#000' }}
              >
                Shop Now
              </Button>
            </div>
          </div>

          {/* Variant Navigation (Floating Right) */}
          {!isLoading && (
            <div className={cn(
              "transition-opacity duration-500",
              scrollProgress > 0.6 ? "opacity-0 pointer-events-none" : "opacity-100"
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
            scrollProgress > 0.8 ? "opacity-0" : "opacity-100"
          )}>
            <Twitter className="w-6 h-6 text-white/50 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-6 h-6 text-white/50 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="w-6 h-6 text-white/50 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </section>

      {/* Below the Fold Content */}
      <div className="relative z-20 bg-background shadow-[0_-100px_200px_rgba(0,0,0,0.7)]">
        <ProductAbout />
        
        <section id="ingredients" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
              <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">The Formula</h2>
              <h3 className="text-6xl font-black tracking-tight leading-tight">PREMIUM FUEL FOR<br/>PEAK PERFORMANCE.</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {[
                { title: 'Prebiotic Fiber', desc: 'Sourced from organic chicory root to optimize gut health and long-term vitality.' },
                { title: 'Electrolytes', desc: 'A precision blend of potassium and magnesium to maintain cellular hydration.' },
                { title: 'Botanical Vitality', desc: 'Natural energy from green tea and guarana for sustained mental clarity.' },
              ].map((ing, i) => (
                <div key={i} className="group p-12 rounded-[3rem] bg-secondary/50 border border-border/50 hover:border-primary/20 transition-all hover:shadow-2xl">
                  <h4 className="text-3xl font-black mb-6 group-hover:translate-x-2 transition-transform">{ing.title}</h4>
                  <p className="text-muted-foreground text-lg leading-relaxed">{ing.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NutritionFacts />
        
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
