
"use client";

import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    <div className="fixed right-12 top-1/2 -translate-y-1/2 z-40 flex items-center gap-8">
      <div className="flex flex-col items-center gap-4">
        <div 
          className="text-8xl font-black tracking-tighter opacity-20 select-none"
          style={{ color: themeColor }}
        >
          {(currentIndex + 1).toString().padStart(2, '0')}
        </div>
        
        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={onPrev}
            className="group flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold rotate-90 origin-center mb-4 text-muted-foreground group-hover:text-primary transition-colors">PREV</span>
            <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
          
          <div className="w-px h-12 bg-border" />
          
          <button 
            onClick={onNext}
            className="group flex flex-col items-center gap-2"
          >
             <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowDown className="w-4 h-4" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold rotate-90 origin-center mt-4 text-muted-foreground group-hover:text-primary transition-colors">NEXT</span>
          </button>
        </div>
      </div>
    </div>
  );
};
