
"use client";

import React from 'react';
import { MapPin, Factory, Truck, Clock, CalendarDays } from 'lucide-react';

export const LocationSection = () => {
  const operatingHours = [
    { day: 'Mon - Sat', hours: '8:00 AM - 6:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  return (
    <section id="location" className="py-24 sm:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          <div className="space-y-12">
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-[10px] sm:text-sm uppercase tracking-[0.4em] sm:tracking-[0.5em] text-primary font-bold">The Source</h2>
              <h3 className="text-5xl sm:text-6xl font-black tracking-tighter leading-none">
                OUR<br/>
                FACILITY.
              </h3>
            </div>
            
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-center lg:text-left">
              Located in Somangalam, our distribution network powered by Anu Enterprises represents the pinnacle of regional excellence, bringing pristine Bliz hydration to Chennai and beyond.
            </p>

            <div className="space-y-6 max-w-md mx-auto lg:mx-0">
              {[
                { 
                  icon: <MapPin className="w-4 h-4 sm:w-5 h-5" />, 
                  label: "2/83 K.H.R Gardens, Somangalam, TN 600133" 
                },
                { 
                  icon: <Factory className="w-4 h-4 sm:w-5 h-5" />, 
                  label: "Anu Enterprises, Naduveerapattu" 
                },
                { 
                  icon: <Truck className="w-4 h-4 sm:w-5 h-5" />, 
                  label: "Chennai Regional Distribution" 
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {item.icon}
                  </div>
                  <span className="font-bold tracking-tight text-xs sm:text-base leading-tight">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Operating Hours & Holiday Info */}
            <div className="p-8 bg-card border border-white/5 rounded-[2.5rem] space-y-6 shadow-xl">
              <div className="flex items-center gap-3 text-primary">
                <Clock className="w-5 h-5" />
                <h4 className="text-xs uppercase tracking-[0.3em] font-black">Operating Hours</h4>
              </div>
              
              <div className="space-y-3">
                {operatingHours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground font-medium">{item.day}</span>
                    <span className="font-black text-foreground">{item.hours}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 text-primary/60 mb-2">
                  <CalendarDays className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Holiday Policy</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Closed on Major National & State Holidays. For special holiday inquiries or collection, please contact the facility directly.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 relative h-[400px] sm:h-[600px] lg:h-[700px] w-full rounded-[2rem] sm:rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl group lg:sticky lg:top-32">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.3939320838576!2d80.0440653757473!3d12.946625815423928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f4fc81075a39%3A0xe3a93aeebe2db1fa!2sAnu%20Enterprises!5e0!3m2!1sen!2sin!4v1770125870219!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Anu Enterprises Location"
              className="transition-all duration-700 sm:group-hover:grayscale-0 sm:group-hover:invert-0 sm:group-hover:contrast-100"
            />
            <div className="absolute inset-0 pointer-events-none border-[8px] sm:border-[12px] border-background/20 rounded-[2rem] sm:rounded-[4rem]" />
          </div>
        </div>
      </div>
    </section>
  );
};
