"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Product', href: '#product' },
    { name: 'Integrity', href: '#nutrition' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed left-0 right-0 z-50 transition-all duration-500 flex justify-center items-center pointer-events-none",
      scrolled ? "top-4" : "top-0"
    )}>
      <div className={cn(
        "w-full max-w-6xl mx-4 transition-all duration-500 pointer-events-auto",
        "flex items-center justify-between px-6 md:px-10",
        scrolled 
          ? "bg-black/60 backdrop-blur-2xl border border-white/10 py-3 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-[0.98]" 
          : "bg-transparent py-8 rounded-none border-transparent scale-100"
      )}>
        <a href="#" className="flex flex-col hover:opacity-80 transition-opacity">
          <span className="text-2xl md:text-3xl font-black tracking-tighter leading-none">BLIZ</span>
          <span className="text-[7px] md:text-[9px] uppercase tracking-[0.2em] font-bold opacity-60 ml-0.5">by Anu Enterprises</span>
        </a>
        
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[9px] md:text-xs uppercase tracking-[0.3em] font-bold text-foreground/70 hover:text-primary transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="md:hidden flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl p-8 flex flex-col justify-center space-y-8 animate-in fade-in zoom-in duration-300 pointer-events-auto">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-8 right-8 rounded-full h-12 w-12 border" 
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="w-6 h-6" />
          </Button>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-4xl font-black uppercase tracking-tight text-center hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-12 border-t flex flex-col items-center gap-4 opacity-40">
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold">ANU ENTERPRISES</span>
            <span className="text-[10px]">© 2024</span>
          </div>
        </div>
      )}
    </nav>
  );
};
