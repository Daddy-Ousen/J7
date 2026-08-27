'use client';

import { Sparkles, Quote, Heart, Flame, ShieldAlert } from 'lucide-react';

export default function BrandManifesto() {
  return (
    <section id="manifesto" className="relative py-32 bg-[#060709] border-t border-white/10 overflow-hidden">
      
      {/* Background Subtle Typography Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.02]">
        <span className="font-serif font-black text-[22vw] text-white whitespace-nowrap">
          IMMORTALITY
        </span>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d4af37] tracking-[0.3em] uppercase mb-4 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>03 // THE EMOTIONAL MANIFESTO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black text-white uppercase tracking-tight leading-tight">
            The 90-Minute <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f5e296] to-[#d4af37]">
              Armor.
            </span>
          </h2>
        </div>

        {/* Core Manifesto Text Block */}
        <div className="relative bg-[#0a0c12] border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl space-y-8">
          
          <Quote className="w-12 h-12 text-[#d4af37]/40 mb-4" />

          <p className="text-lg sm:text-2xl font-serif text-white/95 leading-relaxed tracking-wide">
            A jersey is not merchandise. You do not purchase it for the utility of fabric, nor the vanity of a logo. You slip it on because for ninety minutes, you surrender your cynicism to <span className="text-[#d4af37] font-black underline decoration-1 underline-offset-4">something sacred</span>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#d4af37]">
                <Heart className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">01 // THE RITUAL</span>
              </div>
              <p className="text-xs text-white/60 font-sans leading-relaxed">
                The morning of matchday. Pulling the crest over your chest. It is a metamorphosis from an ordinary person into an unbreakable part of a collective soul.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#10b981]">
                <Flame className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">02 // THE PASSION</span>
              </div>
              <p className="text-xs text-white/60 font-sans leading-relaxed">
                When 60,000 strangers roar in unison under pouring rain, the thread absorbs the vibration of history. Heartbreak, redemption, and glory.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#38bdf8]">
                <ShieldAlert className="w-4 h-4" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">03 // THE LEGACY</span>
              </div>
              <p className="text-xs text-white/60 font-sans leading-relaxed">
                Long after the final whistle blows, a jersey preserves the memory of who you were when your team defied impossible odds.
              </p>
            </div>

          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/50">
            <span>AURA ATELIER // ESSAY 07</span>
            <span className="text-[#d4af37]">“WE DON’T WEAR COLOURS. WE WEAR BELIEF.”</span>
          </div>

        </div>

      </div>
    </section>
  );
}
