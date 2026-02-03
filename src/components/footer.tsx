"use client";

import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex flex-col">
              <h2 className="text-4xl font-black tracking-tighter leading-none">BLIZ</h2>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50 mt-1">by Anu Enterprises</span>
            </div>
            <p className="text-white/60 max-w-sm">
              Premium packaged drinking water crafted for absolute purity and optimal hydration. 
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold">Navigation</h4>
            <ul className="space-y-2 text-white/40 text-sm">
              <li><a href="#product" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold">Legal</h4>
            <ul className="space-y-2 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Settings</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/30 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} BLIZ BIGSTAR WATER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            <Twitter className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 text-white/40 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};
