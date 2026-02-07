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
      setScrolled(window.scrollY > 50);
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
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-12 py-6",
      scrolled ? "bg-background/80 backdrop-blur-lg border-b py-4" : "bg-transparent"
    )}>
      <div className="w-full flex items-center justify-between">
        <a href="#" className="flex flex-col hover:opacity-80 transition-opacity">
          <span className="text-3xl md:text-4xl font-black tracking-tighter leading-none">BLIZ</span>
          <span className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 ml-0.5">by Anu Enterprises</span>
        </a>
        
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold text-foreground/80 hover:text-primary transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="md:hidden flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b p-8 flex flex-col space-y-6 animate-in slide-in-from-top duration-300 shadow-2xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-[0.1em] border-b border-border pb-4"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
