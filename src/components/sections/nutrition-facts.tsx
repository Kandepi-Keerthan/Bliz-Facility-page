
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const NutritionFacts = () => {
  const fssaiLogo = PlaceHolderImages.find(img => img.id === 'fssai-logo');
  const isiMark = PlaceHolderImages.find(img => img.id === 'isi-mark');

  return (
    <section id="nutrition" className="py-32 bg-secondary/30 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">Integrity</h2>
          <h3 className="text-5xl font-black tracking-tight uppercase">Certified Excellence.</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center w-full max-w-4xl">
          {/* Analysis Report Table */}
          <div className="w-full bg-background border-2 border-primary p-6 rounded-none font-mono">
            <h4 className="text-3xl font-black border-b-8 border-primary pb-1 uppercase">Analysis Report</h4>
            <p className="text-sm py-1 border-b">Batch Sampling Integrity</p>
            <div className="flex justify-between items-end border-b-4 border-primary pb-1">
              <span className="text-lg font-bold">Volume</span>
              <span className="text-lg font-bold">1 Litre</span>
            </div>
            <div className="flex justify-between items-end border-b-2 border-primary py-2">
              <span className="text-sm font-black">Parameter</span>
              <span className="text-2xl font-black">Values</span>
            </div>
            <div className="text-right text-xs py-1 border-b">Standard Limit*</div>
            {[
              { label: 'TDS (Total Dissolved Solids)', val: '85 mg/L', dv: '< 500' },
              { label: 'pH Value', val: '7.2', dv: '6.5-8.5' },
              { label: 'Total Hardness', val: '40 mg/L', dv: '< 200' },
              { label: 'Calcium', val: '12 mg/L', dv: '< 75' },
              { label: 'Magnesium', val: '4 mg/L', dv: '< 30' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between py-1 border-b">
                <span><span className="font-black">{item.label}</span></span>
                <span className="font-black">{item.val}</span>
              </div>
            ))}
            <p className="text-[10px] pt-4 italic">
              * Based on IS 14543:2004 standards for packaged drinking water. Periodic testing conducted at government-approved laboratories.
            </p>
          </div>

          {/* Certification Logos */}
          <div className="flex flex-col items-center gap-12">
            <div className="space-y-4 text-center w-full">
              <p className="text-xs uppercase tracking-[0.3em] font-black text-muted-foreground">Regulatory Compliance</p>
              <div className="flex flex-col sm:flex-row gap-16 items-center justify-center pt-8">
                {/* FSSAI Mark */}
                <div className="flex flex-col items-center gap-6">
                  <div className="relative w-40 h-24 flex items-center justify-center bg-white rounded-xl p-3 shadow-lg">
                    {fssaiLogo && (
                      <Image 
                        src={fssaiLogo.imageUrl} 
                        alt="FSSAI Certified"
                        fill
                        className="object-contain p-2"
                        data-ai-hint="fssai logo"
                        unoptimized
                      />
                    )}
                  </div>
                  <p className="text-[10px] font-black tracking-[0.3em] uppercase text-white/50">FSSAI Certified</p>
                </div>

                {/* ISI Mark */}
                <div className="flex flex-col items-center gap-6">
                  <div className="relative w-24 h-24 flex items-center justify-center bg-white rounded-xl p-3 shadow-lg">
                    {isiMark && (
                      <Image 
                        src={isiMark.imageUrl} 
                        alt="ISI Standard"
                        fill
                        className="object-contain p-2"
                        data-ai-hint="isi mark"
                        unoptimized
                      />
                    )}
                  </div>
                  <p className="text-[10px] font-black tracking-[0.3em] uppercase text-white/50">ISI Standard</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 mt-4 border-2 border-dashed border-white/10 rounded-[3rem] text-center bg-white/5 max-w-sm">
              <p className="text-sm font-medium leading-relaxed italic opacity-70">
                "Our facility operates under full government clearance with all necessary NOCs and licenses. We maintain a zero-compromise policy on safety."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
