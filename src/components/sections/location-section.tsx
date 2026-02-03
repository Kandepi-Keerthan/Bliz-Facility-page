
"use client";

import React from 'react';
import { MapPin, Factory, Truck } from 'lucide-react';

export const LocationSection = () => {
  return (
    <section id="location" className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm uppercase tracking-[0.5em] text-primary font-bold">The Source</h2>
              <h3 className="text-6xl font-black tracking-tighter leading-none">
                OUR<br/>
                FACILITY.
              </h3>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Located in Poonthandalam, our K.H.R Gardens facility represents the pinnacle of sustainable distribution, bringing pristine Bliz hydration to the region.
            </p>

            <div className="space-y-6">
              {[
                { 
                  icon: <MapPin className="w-5 h-5" />, 
                  label: "2/83 K.H.R Gardens, Somangalam, TN 600133" 
                },
                { 
                  icon: <Factory className="w-5 h-5" />, 
                  label: "W2WW+JM Poonthandalam, Tamil Nadu" 
                },
                { 
                  icon: <Truck className="w-5 h-5" />, 
                  label: "Chennai Regional Distribution" 
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {item.icon}
                  </div>
                  <span className="font-bold tracking-tight text-sm md:text-base">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 relative h-[500px] w-full rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.674488688414!2d80.053255!3d12.928625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f58e1d555555%3A0x7c7c7c7c7c7c7c7c!2sPoonthandalam%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Factory Location"
              className="transition-all duration-700 group-hover:grayscale-0 group-hover:invert-0 group-hover:contrast-100"
            />
            <div className="absolute inset-0 pointer-events-none border-[12px] border-background/20 rounded-[4rem]" />
          </div>
        </div>
      </div>
    </section>
  );
};
