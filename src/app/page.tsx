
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
      // We only want the parallax to work within the first screen height
      const progress = window.scrollY / window.innerHeight;
      if (progress <= 1) {
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeVariant = useCallback((newIndex: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setVariantIndex(newIndex);
      // When switching variants, we might want to reset scroll or handle loading
      // For this demo, we'll just swap sequences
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

      {/* Hero Content Overlay */}
      <section className="relative h-screen w-full flex items-center px-12 z-10 overflow-hidden">
        {/* Left Side Content */}
        <div className={cn(
          "max-w-xl transition-all duration-700 transform",
          isTransitioning ? "opacity-0 -translate-x-12" : "opacity-100 translate-x-0"
        )}>
          <div className="space-y-1 mb-8">
            <h1 className="text-[12rem] font-black tracking-tighter leading-none m-0 p-0 text-white drop-shadow-2xl">
              {currentVariant.name}
            </h1>
            <p className="text-xl uppercase tracking-[0.4em] font-light text-white/80">
              {currentVariant.subtitle}
            </p>
          </div>
          
          <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-md backdrop-blur-sm bg-black/5 p-4 rounded-xl">
            {currentVariant.description}
          </p>
          
          <div className="flex gap-4">
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full bg-transparent text-white border-white border-2 hover:bg-white hover:text-black px-12 py-8 text-lg font-bold uppercase tracking-widest transition-all"
            >
              Learn More
            </Button>
            <Button 
              size="lg" 
              className="rounded-full bg-white text-black hover:bg-white/90 px-12 py-8 text-lg font-bold uppercase tracking-widest transition-all"
              style={{ backgroundColor: currentVariant.themeColor, color: '#000' }}
            >
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Center Area: Intentionally Empty to showcase background */}

        {/* Variant Navigation (Right Side) */}
        {!isLoading && (
          <VariantNav 
            currentIndex={variantIndex}
            total={VARIANTS.length}
            onNext={nextVariant}
            onPrev={prevVariant}
            themeColor={currentVariant.themeColor}
          />
        )}

        {/* Bottom Social Icons */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8 z-40">
          <Twitter className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
          <Instagram className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
          <Facebook className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
        </div>
      </section>

      {/* Below the Fold Content */}
      <div className="relative z-20 bg-background shadow-[0_-50px_100px_rgba(0,0,0,0.5)]">
        <ProductAbout />
        
        <section id="ingredients" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">Inside</h2>
              <h3 className="text-5xl font-black tracking-tight">BETTER FUEL FOR<br/>BETTER MOMENTS.</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Prebiotic Fiber', desc: 'Sourced from chicory root to support your gut health and overall well-being.' },
                { title: 'Electrolytes', desc: 'Critical minerals like potassium and magnesium to keep you hydrated and alert.' },
                { title: 'Botanical Extracts', desc: 'Green tea and guarana for a smooth, natural energy lift without jitters.' },
              ].map((ing, i) => (
                <div key={i} className="group p-10 rounded-[2.5rem] bg-secondary border border-transparent hover:border-primary/20 transition-all">
                  <h4 className="text-2xl font-black mb-4 group-hover:translate-x-2 transition-transform">{ing.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{ing.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NutritionFacts />
        
        <section id="reviews" className="py-32 px-6 bg-background">
          <div className="max-w-7xl mx-auto">
             <div className="mb-16 text-center">
              <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">Community</h2>
              <h3 className="text-5xl font-black tracking-tight">VOTED BEST REFRESHMENT.</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { author: 'Sarah J.', text: 'Finally a soda that doesn\'t make me feel guilty. BigStar is my daily go-to!', rating: 5 },
                { author: 'Mike D.', text: 'The grape flavor is incredible. Tastes just like my childhood but better ingredients.', rating: 5 },
                { author: 'Elena R.', text: 'Perfect carbonation level. The packaging looks premium and fits my aesthetic.', rating: 4 },
              ].map((review, i) => (
                <div key={i} className="bg-card p-12 rounded-[3rem] border shadow-sm">
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <div key={star} className={cn("w-4 h-4 rounded-full", star < review.rating ? "bg-primary" : "bg-muted")} />
                    ))}
                  </div>
                  <p className="text-xl font-medium leading-relaxed mb-8 italic">"{review.text}"</p>
                  <p className="text-xs uppercase tracking-widest font-black">— {review.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQSection />

        <section id="contact" className="py-32 bg-primary text-primary-foreground px-6 rounded-t-[5rem]">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h3 className="text-7xl font-black tracking-tighter leading-none">JOIN THE BLIZ<br/>REVOLUTION.</h3>
            <p className="text-xl opacity-80 max-w-2xl mx-auto">
              Subscribe to get 15% off your first order and stay updated on our latest limited edition drops.
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="flex-1 bg-transparent border-b-2 border-primary-foreground/30 py-4 px-2 focus:border-primary-foreground outline-none text-xl font-bold placeholder:text-primary-foreground/30"
              />
              <Button size="lg" variant="secondary" className="rounded-full px-12 py-8 text-lg font-black uppercase tracking-widest">
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
