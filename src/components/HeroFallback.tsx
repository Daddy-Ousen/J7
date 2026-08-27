'use client';

import Image from 'next/image';
import { ArrowDown, Zap, ShieldCheck } from 'lucide-react';
import { DeviceSignals } from '@/types';

interface HeroFallbackProps {
  deviceSignals: DeviceSignals;
  simulatedFallback?: boolean;
}

/**
 * HeroFallback: First-Class Low-End & Reduced-Motion Experience
 *
 * PRODUCTION NOTE:
 * In production, generating a multi-frame 3D sequence demands high 3D rendering pipeline costs
 * (Blender/Cinema4D exports) and substantial data payload (~1.5MB - 3MB).
 * For users on constrained 2G/3G connections (e.g. Bangladesh mobile networks),
 * data-saver modes, low-RAM Android phones, or users with vestibular motion sensitivity,
 * this component serves a single high-quality static WebP hero asset (~35KB total payload)
 * with instant paint and fluid CSS-only fade-ins.
 */
export default function HeroFallback({ deviceSignals, simulatedFallback }: HeroFallbackProps) {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen bg-[#060709] flex items-center justify-center overflow-hidden pt-20 pb-16 px-4 sm:px-6">
      
      {/* Background Spotlight and Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#d4af37]/10 via-[#181c26]/20 to-transparent blur-3xl opacity-60" />
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* Left Column: Headline & Emotional Brand Positioning */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          
          {/* Constrained Device Badge & Transparency Notice */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[11px] tracking-wider animate-fadeIn">
            <Zap className="w-3.5 h-3.5" />
            <span>OPTIMIZED STATIC EXPERIENCE // LOW-BANDWIDTH MODE</span>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#d4af37] uppercase">
              The 2026 Icon Series • Home Edition
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-black tracking-tight text-white leading-[1.05] uppercase">
              A Second <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f5e296] to-[#d4af37]">
                Skin.
              </span>
            </h1>
          </div>

          <p className="text-sm sm:text-base text-[#94a3b8] max-w-xl font-sans leading-relaxed">
            Not just sportswear. The tangible manifestation of collective belief, heartbreak, euphoria, and immortality. 90 minutes of faith woven into 240g HydroWeave mesh.
          </p>

          {/* Key Kit Highlights Grid */}
          <div className="grid grid-cols-3 gap-4 pt-2 w-full max-w-lg border-y border-white/10 py-4 font-mono">
            <div>
              <span className="block text-[10px] text-white/40 uppercase tracking-widest">Crest</span>
              <span className="text-xs sm:text-sm text-white font-bold">3D Silicone</span>
            </div>
            <div>
              <span className="block text-[10px] text-white/40 uppercase tracking-widest">Weave</span>
              <span className="text-xs sm:text-sm text-white font-bold">HydroWeave 240g</span>
            </div>
            <div>
              <span className="block text-[10px] text-white/40 uppercase tracking-widest">Edition</span>
              <span className="text-xs sm:text-sm text-[#d4af37] font-bold">01 // Obsidian</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#locker-room"
              className="px-7 py-3.5 rounded-lg bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl shadow-[#d4af37]/20 flex items-center gap-2 group"
            >
              <span>Explore The Drop</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#manifesto"
              className="px-6 py-3.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs sm:text-sm tracking-wider uppercase transition-all duration-300"
            >
              Read Manifesto
            </a>
          </div>

          {/* Fallback Reason Notice */}
          <div className="flex items-center gap-2 pt-2 text-[10px] font-mono text-white/40">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {simulatedFallback
                ? 'Simulation: Multi-frame scrub bypassed to conserve bandwidth.'
                : deviceSignals.reason
                ? `Active fallback: ${deviceSignals.reason}`
                : 'Served lightweight static asset for maximum performance.'}
            </span>
          </div>
        </div>

        {/* Right Column: High-Res Static Jersey Showcase */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#090b10] shadow-2xl p-4 flex items-center justify-center">
            
            {/* Ambient Spotlight */}
            <div className="absolute inset-0 bg-radial from-[#d4af37]/15 to-transparent opacity-50 pointer-events-none" />
            
            <Image
              src="/hero-fallback.webp"
              alt="Aura Atelier 2026 Icon Jersey"
              width={800}
              height={1000}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            />

            {/* Corner Badges */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-[#d4af37] bg-black/60 border border-white/10 px-2 py-0.5 rounded">
              01 // OBSIDIAN NOIR
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-white/60 bg-black/60 border border-white/10 px-2 py-0.5 rounded">
              STATIC FALLBACK ASSET
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
