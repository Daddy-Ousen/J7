'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

const TOTAL_FRAMES = 60;
const INITIAL_PRIORITY_FRAMES = [1, 2, 3, 4, 5, 6, 15, 30, 45, 60];

interface UseFramePreloaderOptions {
  enabled?: boolean;
}

export function useFramePreloader({ enabled = true }: UseFramePreloaderOptions = {}) {
  const [resolution, setResolution] = useState<'mobile' | 'desktop'>('desktop');
  const [loadedCount, setLoadedCount] = useState(0);
  const [isInitialReady, setIsInitialReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const isCancelledRef = useRef(false);

  // 1. Determine viewport resolution set (Avoid serving 1600px desktop frames to 375px mobile)
  useEffect(() => {
    const updateResolution = () => {
      const isMobile = window.innerWidth < 768;
      setResolution(isMobile ? 'mobile' : 'desktop');
    };

    updateResolution();
    window.addEventListener('resize', updateResolution);
    return () => window.removeEventListener('resize', updateResolution);
  }, []);

  // 2. Progressive preloader queue
  useEffect(() => {
    if (!enabled) return;

    isCancelledRef.current = false;
    imagesRef.current.clear();
    setLoadedCount(0);
    setIsInitialReady(false);

    const folder = resolution === 'mobile' ? '/frames/mobile' : '/frames/desktop';

    const getFrameUrl = (frameNum: number) => {
      const padded = String(frameNum).padStart(3, '0');
      return `${folder}/frame-${padded}.webp`;
    };

    const loadImage = (frameNum: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        if (imagesRef.current.has(frameNum)) {
          resolve(imagesRef.current.get(frameNum)!);
          return;
        }

        const img = new Image();
        img.src = getFrameUrl(frameNum);
        img.onload = () => {
          if (isCancelledRef.current) return;
          imagesRef.current.set(frameNum, img);
          setLoadedCount((prev) => prev + 1);
          resolve(img);
        };
        img.onerror = (err) => {
          console.warn(`Failed to load frame ${frameNum}:`, err);
          reject(err);
        };
      });
    };

    const startProgressiveLoad = async () => {
      try {
        // Priority Phase 1: Load immediate first frame for instant initial paint
        await loadImage(1);
        if (isCancelledRef.current) return;
        setIsInitialReady(true);

        // Priority Phase 2: Load initial burst + key angular milestones
        const priorityPromises = INITIAL_PRIORITY_FRAMES.map((f) => loadImage(f).catch(() => null));
        await Promise.all(priorityPromises);

        if (isCancelledRef.current) return;

        // Priority Phase 3: Sequentially load remaining frames in small non-blocking batches
        for (let f = 1; f <= TOTAL_FRAMES; f++) {
          if (isCancelledRef.current) break;
          if (!imagesRef.current.has(f)) {
            await loadImage(f).catch(() => null);
            // Brief yield to keep main thread completely unblocked
            await new Promise((res) => setTimeout(res, 8));
          }
        }
      } catch (err) {
        if (!isCancelledRef.current) {
          setLoadError('Frame loading interrupted');
        }
      }
    };

    startProgressiveLoad();

    return () => {
      isCancelledRef.current = true;
    };
  }, [enabled, resolution]);

  /**
   * Retrieves the HTMLImageElement for frame index (0 to 59).
   * If exact frame is still downloading, returns closest available frame
   * to guarantee zero visual flicker or black screen while scrubbing.
   */
  const getFrame = useCallback((frameIndex: number): HTMLImageElement | null => {
    const frameNum = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(frameIndex) + 1));
    
    // Check exact frame
    if (imagesRef.current.has(frameNum)) {
      return imagesRef.current.get(frameNum)!;
    }

    // Search nearest available frame
    let closestFrame: HTMLImageElement | null = null;
    let minDistance = Infinity;

    for (const [key, img] of imagesRef.current.entries()) {
      const distance = Math.abs(key - frameNum);
      if (distance < minDistance) {
        minDistance = distance;
        closestFrame = img;
      }
    }

    return closestFrame;
  }, []);

  const progressPercent = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return {
    resolution,
    loadedCount,
    totalFrames: TOTAL_FRAMES,
    progressPercent,
    isInitialReady,
    loadError,
    getFrame,
  };
}
