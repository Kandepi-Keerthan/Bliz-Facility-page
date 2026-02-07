
"use client";

import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VariantNavProps {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  themeColor: string;
}

export const VariantNav: React.FC<VariantNavProps> = ({
  currentIndex,
  total,
  onPrev,
  onNext,
  themeColor
}) => {
  return (
    <div className="fixed right-4 sm:right-12 top-1/2 -translate-y-1/2 z-40 flex items-center gap-4 sm:gap-8">
      <div className="flex flex-col items-center gap-2 sm:gap-4">
        <div 
          className="text-5xl sm:text-8xl font-black tracking-tighter opacity-20 select-none"
          style={{ color: themeColor }}
        >
          {(currentIndex + 1).toString().padStart(2, '0')}
        </div>
        
        <div className="flex flex-col items-center gap-3 sm:gap-4">
          <button 
            onClick={onPrev}
            className="group flex flex-col items-center gap-1 sm:gap-2"
            aria-label="Previous Variant"
          >
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.3em] font-bold rotate-90 origin-center mb-4 text-muted-foreground group-hover:text-primary transition-colors">PREV</span>
            <div className="w-8 h-8 sm:w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowUp className="w-3 h-3 sm:w-4 h-4" />
            </div>
          </button>
          
          <div className="w-px h-8 sm:h-12 bg-border" />
          
          <button 
            onClick={onNext}
            className="group flex flex-col items-center gap-1 sm:gap-2"
            aria-label="Next Variant"
          >
             <div className="w-8 h-8 sm:w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowDown className="w-3 h-3 sm:w-4 h-4" />
            </div>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.3em] font-bold rotate-90 origin-center mt-4 text-muted-foreground group-hover:text-primary transition-colors">NEXT</span>
          </button>
        </div>
      </div>
    </div>
  );
};
