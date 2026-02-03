
"use client";

import React from 'react';
import { Progress } from "@/components/ui/progress";

interface LoadingOverlayProps {
  progress: number;
  visible: boolean;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ progress, visible }) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700">
      <div className="w-full max-w-md px-8 text-center">
        <h1 className="text-6xl font-black tracking-tighter mb-12 animate-pulse">
          BLIZ
        </h1>
        
        <div className="space-y-4">
          <div className="flex justify-between text-xs font-medium uppercase tracking-widest text-muted-foreground">
            <span>PREPARING EXPERIENCE</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-1 bg-muted" />
        </div>
        
        <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/50">
          Loading cinematic sequence
        </p>
      </div>
    </div>
  );
};
