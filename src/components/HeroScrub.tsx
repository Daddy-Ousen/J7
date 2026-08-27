'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useFramePreloader } from '@/hooks/useFramePreloader';
import HeroFallback from '@/components/HeroFallback';
import { ArrowDown, Loader2, Sparkles, ChevronDown, Shield } from 'lucide-react';
import { DeviceSignals } from '@/types';

interface HeroScrubProps {
  deviceSignals: DeviceSignals;
  shouldTriggerFallback: boolean;
  simulatedFallback: boolean;
}

export default function HeroScrub({
  deviceSignals,
  shouldTriggerFallback,
  simulatedFallback,
}: HeroScrubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {
    resolution,
    loadedCount,
    totalFrames,
    progressPercent,
    isInitialReady,
    getFrame,
  } = useFramePreloader({ enabled: !shouldTriggerFallback });

  const [scrollProgress, setScrollProgress] = useState(0);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  // Compute scroll progress [0, 1] through the 260vh pinned hero track
  const updateScroll = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const totalScrollableDistance = containerRef.current.offsetHeight - window.innerHeight;

    if (totalScrollableDistance <= 0) return;

    const rawProgress = -rect.top / totalScrollableDistance;
    const clampedProgress = Math.max(0, Math.min(1, rawProgress));

    targetProgressRef.current = clampedProgress;
    setScrollProgress(clampedProgress);
  }, []);

  useEffect(() => {
    if (shouldTriggerFallback) return;

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    updateScroll();

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [updateScroll, shouldTriggerFallback]);

  // RequestAnimationFrame Double-Buffered Scrub Rendering Loop with Lerp Smoothing
  useEffect(() => {
    if (shouldTriggerFallback) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let isRunning = true;

    const renderLoop = () => {
      if (!isRunning) return;

      // Smooth interpolation for butter-smooth 60/120fps motion
      const delta = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += delta * 0.18;

      // Map progress to frame index [0, 59]
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(currentProgressRef.current * (totalFrames - 0.01)))
      );

      const frameImg = getFrame(frameIndex);

      if (frameImg && frameImg.complete && frameImg.naturalWidth > 0) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const displayWidth = canvas.clientWidth;
        const displayHeight = canvas.clientHeight;

        if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
          canvas.width = displayWidth * dpr;
          canvas.height = displayHeight * dpr;
        }

        ctx.save();
        ctx.scale(dpr, dpr);

        // Calculate aspect ratio containment
        const imgRatio = frameImg.naturalWidth / frameImg.naturalHeight;
        const canvasRatio = displayWidth / displayHeight;

        let drawW = displayWidth;
        let drawH = displayHeight;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawH = displayHeight;
          drawW = displayHeight * imgRatio;
          offsetX = (displayWidth - drawW) / 2;
        } else {
          drawW = displayWidth;
          drawH = displayWidth / imgRatio;
          offsetY = (displayHeight - drawH) / 2;
        }

        // Fill deep studio black
        ctx.fillStyle = '#060709';
        ctx.fillRect(0, 0, displayWidth, displayHeight);

        // Draw active pre-rendered frame
        ctx.drawImage(frameImg, offsetX, offsetY, drawW, drawH);

        ctx.restore();
      }

      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      isRunning = false;
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [getFrame, totalFrames, shouldTriggerFallback]);

  // If low-end signals, saveData, slow network, or prefers-reduced-motion is detected:
  // render the dedicated static hero fallback path
  if (shouldTriggerFallback) {
    return (
      <HeroFallback
        deviceSignals={deviceSignals}
        simulatedFallback={simulatedFallback}
      />
    );
  }

  // Phase ranges for dynamic scroll narrative overlay
  const isPhase1 = scrollProgress < 0.28;
  const isPhase2 = scrollProgress >= 0.28 && scrollProgress < 0.72;
  const isPhase3 = scrollProgress >= 0.72;

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[260vh] bg-[#060709]"
    >
      {/* Pinned Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Dynamic Studio Lighting Vignette */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute inset-0 bg-radial from-transparent via-[#060709]/25 to-[#060709]/85" />
          <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#060709] to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#060709] to-transparent" />
        </div>

        {/* 3D Canvas Turntable Display */}
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain block select-none"
        />

        {/* Initial Loading State */}
        {!isInitialReady && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060709] z-20 gap-3">
            <Loader2 className="w-8 h-8 text-[#d4af37] animate-spin" />
            <span className="font-mono text-xs text-white/60 tracking-widest uppercase">
              Initializing 3D Sequence...
            </span>
          </div>
        )}

        {/* DYNAMIC SCROLL NARRATIVE OVERLAYS */}
        <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-8 lg:p-12 max-w-7xl mx-auto w-full">
          
          {/* Top Telemetry & Stream Status Badges */}
          <div className="flex items-center justify-between pt-16 sm:pt-16">
            <div className="flex items-center gap-2 bg-black/60 border border-white/10 backdrop-blur-md px-3 py-1 rounded-full">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[9px] sm:text-[11px] tracking-[0.2em] text-white/80 uppercase">
                360° SCRUB • {resolution.toUpperCase()} STREAM
              </span>
            </div>

            {/* Frame Loading Progress Pill */}
            <div className="font-mono text-[9px] sm:text-[11px] text-white/70 bg-black/60 border border-white/10 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2">
              <span className="text-[#d4af37] font-bold">
                {progressPercent < 100 ? `BUFFERING ${progressPercent}%` : `READY 60/60`}
              </span>
              <div className="w-12 h-1 bg-white/15 rounded-full overflow-hidden hidden sm:block">
                <div
                  className="h-full bg-[#d4af37] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Dynamic Story Text Phases (Positioned cleanly at bottom third) */}
          <div className="relative w-full flex flex-col items-center text-center mt-auto mb-2 sm:mb-4 pointer-events-auto">
            
            {/* PHASE 1: 0% - 28% (Initial Front Presentation) */}
            <div
              className={`transition-all duration-700 max-w-2xl px-5 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 shadow-2xl ${
                isPhase1
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-6 pointer-events-none absolute'
              }`}
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] font-mono text-[10px] sm:text-xs tracking-widest uppercase mb-1.5">
                <Sparkles className="w-3 h-3" />
                <span>The 2026 Icon Drop</span>
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-white uppercase leading-[1.05]">
                A Second <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f5e296] to-[#d4af37]">Skin.</span>
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#94a3b8] font-sans max-w-md mx-auto leading-relaxed">
                Not just sportswear. The tangible manifestation of collective belief, heartbreak, and euphoria.
              </p>
            </div>

            {/* PHASE 2: 28% - 72% (360 Detail & Back Inspection) */}
            <div
              className={`transition-all duration-700 max-w-2xl px-5 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 shadow-2xl ${
                isPhase2
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-6 pointer-events-none absolute'
              }`}
            >
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#10b981] uppercase block mb-1">
                HydroWeave 240g • 360° Inspection
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-black tracking-tight text-white uppercase leading-tight">
                Engineered For <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-white to-[#d4af37]">Immortality.</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#94a3b8] max-w-md mx-auto font-mono text-[10px] sm:text-xs tracking-wider">
                Thermo-bonded seams. 3D silicone badge. Laser-perforated upper spine ventilation.
              </p>
            </div>

            {/* PHASE 3: 72% - 100% (Completed Scrub Call to Action) */}
            <div
              className={`transition-all duration-700 max-w-2xl px-5 py-4 rounded-2xl bg-black/50 backdrop-blur-lg border border-[#d4af37]/30 shadow-2xl ${
                isPhase3
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-6 pointer-events-none absolute'
              }`}
            >
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-[#d4af37] uppercase block mb-1">
                01 // Obsidian Noir Edition
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-white uppercase leading-tight">
                Carry The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f5e296] to-[#d4af37]">Crest.</span>
              </h2>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#locker-room"
                  className="px-6 sm:px-8 py-3 rounded-lg bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-mono font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 shadow-2xl shadow-[#d4af37]/30 flex items-center gap-2 group cursor-pointer"
                >
                  <span>Enter The Locker Room</span>
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Scrub Hint Bar */}
          <div className="flex items-center justify-between pb-4 sm:pb-6">
            {/* Scroll Progress Bar */}
            <div className="flex items-center gap-2.5 bg-black/50 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <span className="font-mono text-[9px] text-white/50 uppercase">SCRUB:</span>
              <div className="w-20 sm:w-32 h-[3px] bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#d4af37] to-[#10b981] transition-all duration-75"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span className="font-mono text-[10px] text-[#d4af37] font-bold">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>

            {/* Scroll To Scrub Pill Indicator */}
            {scrollProgress < 0.9 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-white/10 text-white/80 font-mono text-[9px] sm:text-[10px] tracking-wider backdrop-blur-md animate-bounce">
                <span>SCROLL TO ROTATE 360°</span>
                <ChevronDown className="w-3 h-3 text-[#d4af37]" />
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
