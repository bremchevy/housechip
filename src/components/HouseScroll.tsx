'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform } from 'framer-motion';

interface HouseScrollProps {
  totalFrames: number;
  onLoadProgress?: (progress: number) => void;
}

export default function HouseScroll({ totalFrames, onLoadProgress }: HouseScrollProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Transform scroll progress to frame index
  const frameProgress = useTransform(scrollYProgress, (progress) => {
    return Math.max(0, Math.min(1, progress));
  });

  // Preload all images
  useEffect(() => {
    if (totalFrames === 0) return;

    let loadedCount = 0;
    const imagePromises: Promise<HTMLImageElement>[] = [];

    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          const progress = loadedCount / totalFrames;
          setLoadProgress(progress);
          onLoadProgress?.(progress);
          resolve(img);
        };
        img.onerror = () => {
          // Create a placeholder image for failed loads
          const placeholder = new Image();
          placeholder.width = 1920;
          placeholder.height = 1080;
          loadedCount++;
          const progress = loadedCount / totalFrames;
          setLoadProgress(progress);
          onLoadProgress?.(progress);
          resolve(placeholder);
        };
        // Support both naming conventions: frame_X.webp and ezgif-frame-XXX.jpg
        const paddedIndex = String(index + 1).padStart(3, '0');
        img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
      });
    };

    // Load all images
    for (let i = 0; i < totalFrames; i++) {
      imagePromises.push(loadImage(i));
    }

    Promise.all(imagePromises)
      .then((loadedImages) => {
        imagesRef.current = loadedImages;
        setImages(loadedImages);
        setIsLoaded(true);
        setLoadProgress(1);
        onLoadProgress?.(1);
      })
      .catch((error) => {
        console.error('Error loading images:', error);
        setIsLoaded(true); // Still allow rendering even if some fail
      });
  }, [totalFrames, onLoadProgress]);

  // Handle canvas drawing
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Draw function
    const drawFrame = (frame: number) => {
      if (frame < 0 || frame >= images.length) return;

      const img = images[frame];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const rect = canvas.getBoundingClientRect();
      const canvasWidth = rect.width;
      const canvasHeight = rect.height;
      
      // Clear with white background to match image background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      
      // Calculate dimensions to maintain aspect ratio and center (contain behavior)
      const canvasAspect = canvasWidth / canvasHeight;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      
      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspect > canvasAspect) {
        // Image is wider - fit to width
        drawWidth = canvasWidth;
        drawHeight = drawWidth / imgAspect;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        // Image is taller - fit to height
        drawHeight = canvasHeight;
        drawWidth = drawHeight * imgAspect;
        offsetX = (canvasWidth - drawWidth) / 2;
      }

      // Draw with high quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Animation loop that responds to scroll
    let lastFrame = -1;
    const animate = () => {
      const progress = frameProgress.get();
      const frame = Math.floor(progress * (totalFrames - 1));
      
      if (frame !== lastFrame && frame >= 0 && frame < images.length) {
        lastFrame = frame;
        setCurrentFrame(frame);
        drawFrame(frame);
      }
      
      rafRef.current = requestAnimationFrame(animate);
    };

    // Initial draw
    drawFrame(0);
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isLoaded, images, frameProgress, totalFrames]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-white overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
          style={{ imageRendering: 'high-quality' }}
        />
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-2 border-black/20 border-t-black/60 rounded-full animate-spin" />
              <p className="text-sm text-black/40 font-medium tracking-tight">
                {onLoadProgress ? `${Math.round(loadProgress * 100)}%` : 'Loading...'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


