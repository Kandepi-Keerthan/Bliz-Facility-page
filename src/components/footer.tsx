"use client";

import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-24 px-6 md:px-12 w-full border-t border-white/5">
      <div className="w-full">
        <div className="grid md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex flex-col">
              <h2 className="text-5xl font-black tracking-tighter leading-none">BLIZ</h2>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold opacity-50 mt-2">by Anu Enterprises</span>
            </div>
            <p className="text-white/60 max-w-md text-lg leading-relaxed">
              Premium packaged drinking water crafted for absolute purity and optimal hydration. Sourced and distributed with integrity.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.4em] font-bold text-white/40">Navigation</h4>
            <ul className="space-y-3 text-white/60 text-sm font-medium">
              <li><a href="#product" className="hover:text-white transition-colors">About Product</a></li>
              <li><a href="#nutrition" className="hover:text-white transition-colors">Integrity</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Distribution</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.4em] font-bold text-white/40">Legal</h4>
            <ul className="space-y-3 text-white/60 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-bold">
            &copy; {new Date().getFullYear()} ANU ENTERPRISE. ALL RIGHTS RESERVED.
          </p>
          <div className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-bold">
            Anu Enterprises • Naduveerapattu, Chennai
          </div>
        </div>
      </div>
    </footer>
  );
};