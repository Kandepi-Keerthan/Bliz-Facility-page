
"use client";

import React, { useRef, useEffect, useState } from 'react';

interface ParallaxSequenceProps {
  pattern: string;
  frameCount: number;
  scrollProgress: number; // 0 to 1
  onLoadProgress?: (progress: number) => void;
  onLoaded?: () => void;
}

export const ParallaxSequence: React.FC<ParallaxSequenceProps> = ({
  pattern,
  frameCount,
  scrollProgress,
  onLoadProgress,
  onLoaded,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];

    const loadImages = async () => {
      const promises = Array.from({ length: frameCount }).map((_, i) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          const indexStr = (i + 1).toString().padStart(3, '0');
          img.src = pattern.replace('{index}', indexStr);
          img.onload = () => {
            loadedCount++;
            onLoadProgress?.((loadedCount / frameCount) * 100);
            resolve();
          };
          img.onerror = () => {
            // Fallback for missing frames in random generators
            loadedCount++;
            resolve();
          };
          tempImages[i] = img;
        });
      });

      await Promise.all(promises);
      setImages(tempImages);
      setIsReady(true);
      onLoaded?.();
    };

    loadImages();

    return () => {
      tempImages.forEach(img => img.onload = null);
    };
  }, [pattern, frameCount]);

  useEffect(() => {
    if (!isReady || images.length === 0 || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(scrollProgress * (frameCount - 1)))
    );

    const image = images[frameIndex];
    if (image && image.complete) {
      const canvas = canvasRef.current;
      const hRatio = canvas.width / image.width;
      const vRatio = canvas.height / image.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - image.width * ratio) / 2;
      const centerShift_y = (canvas.height - image.height * ratio) / 2;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        image,
        0, 0, image.width, image.height,
        centerShift_x, centerShift_y, image.width * ratio, image.height * ratio
      );
    }
  }, [scrollProgress, images, isReady, frameCount]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
    />
  );
};
