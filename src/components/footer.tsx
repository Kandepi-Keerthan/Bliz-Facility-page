"use client";

import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full px-4 sm:px-12 pb-12 pt-12 bg-background">
      <div className="max-w-7xl mx-auto bg-black/40 backdrop-blur-xl border border-white/5 rounded-[3rem] p-12 sm:p-20 shadow-2xl">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2 space-y-10">
            <div className="flex flex-col">
              <h2 className="text-6xl font-black tracking-tighter leading-none">BLIZ</h2>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-bold opacity-40 mt-3">by Anu Enterprises</span>
            </div>
            <p className="text-white/50 max-w-md text-lg leading-relaxed font-light">
              Premium packaged drinking water crafted for absolute purity and optimal hydration. Sourced from pristine groundwater and distributed with integrity across Chennai.
            </p>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.5em] font-bold text-primary">Discover</h4>
            <ul className="space-y-4 text-white/60 text-sm font-medium">
              <li><a href="#product" className="hover:text-white transition-colors">The Bottle</a></li>
              <li><a href="#nutrition" className="hover:text-white transition-colors">Our Integrity</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Distribution</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Support FAQ</a></li>
            </ul>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/30">Connect</h4>
            <ul className="space-y-4 text-white/60 text-sm font-medium">
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-[10px] text-white/20 uppercase tracking-[0.5em] font-bold">
              &copy; {new Date().getFullYear()} ANU ENTERPRISE. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="text-[9px] text-white/10 uppercase tracking-[0.3em] font-bold text-center md:text-right">
            Naduveerapattu, Somangalam, Chennai - 600133
          </div>
        </div>
      </div>
    </footer>
  );
};
