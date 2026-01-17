'use client';

import { useEffect, useState } from 'react';
import HouseScroll from '@/components/HouseScroll';

// Dynamically count frames - adjust this based on your actual frame count
// For now, we'll try to detect or use a reasonable default
const DEFAULT_FRAME_COUNT = 240; // Adjust based on your sequence

export default function Home() {
  const [totalFrames, setTotalFrames] = useState(DEFAULT_FRAME_COUNT);
  const [loadProgress, setLoadProgress] = useState(0);

  // Frame detection - stops immediately when a frame is missing
  useEffect(() => {
    const detectFrames = async () => {
      let count = 0;
      
      // Check frames sequentially, stop on first missing frame
      while (count < 300) {
        const paddedIndex = String(count + 1).padStart(3, '0');
        try {
          // Try ezgif-frame-XXX.jpg first (current format)
          const response = await fetch(`/sequence/ezgif-frame-${paddedIndex}.jpg`, { method: 'HEAD' });
          if (response.ok) {
            count++;
          } else {
            // Fallback to frame_X.webp format
            const fallbackResponse = await fetch(`/sequence/frame_${count}.webp`, { method: 'HEAD' });
            if (fallbackResponse.ok) {
              count++;
            } else {
              // Stop immediately when both formats fail
              break;
            }
          }
        } catch {
          // Stop on error
          break;
        }
      }
      
      if (count > 0) {
        setTotalFrames(count);
      }
    };

    detectFrames();
  }, []);

  return (
    <div className="relative w-full bg-white">
      <HouseScroll 
        totalFrames={totalFrames} 
        onLoadProgress={setLoadProgress}
      />
    </div>
  );
}
