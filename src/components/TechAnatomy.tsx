'use client';

import { Layers, Wind, ShieldCheck, Recycle } from 'lucide-react';

const CRAFT_PILLARS = [
  {
    icon: Wind,
    title: 'HydroWeave 240g Matrix',
    subtitle: 'Dynamic Aeration Weft',
    description:
      'Engineered with micro-channel capillaries that pull perspiration away from skin in under 0.4 seconds while maintaining optimal muscle compression.',
    tag: 'WEIGHT: 240 GSM',
    color: '#38bdf8',
  },
  {
    icon: ShieldCheck,
    title: '3D Silicone Relief Crest',
    subtitle: 'Tactile Monogram Emblem',
    description:
      'Thermo-pressed at 180°C with 0.8mm sculpted relief. Gilded with micro-metallic foil that glints under stadium floodlights without cracking or peeling.',
    tag: 'TOLERANCE: 0.05MM',
    color: '#d4af37',
  },
  {
    icon: Layers,
    title: 'Ultrasonic Bonded Seams',
    subtitle: 'Zero-Friction Flatlock',
    description:
      'Eliminates traditional thread stitching on pressure points. Seams are laser-cut and ultrasonically welded to prevent chafing during explosive 90-minute sprints.',
    tag: 'JOINING: 40KHZ WELD',
    color: '#10b981',
  },
  {
    icon: Recycle,
    title: 'Circular Marine Polymer',
    subtitle: 'Upcycled Ocean Thread',
    description:
      'Every jersey diverts 14 post-consumer marine plastics from coastal ecosystems, spun into hyper-durable high-tensile filament yarn.',
    tag: 'RECYCLED: 100% PCR',
    color: '#a855f7',
  },
];

export default function TechAnatomy() {
  return (
    <section id="craft" className="relative py-28 bg-[#07080c] border-t border-white/10 overflow-hidden">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#10b981] tracking-[0.3em] uppercase mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>04 // TECHNICAL SPECIFICATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white uppercase">
              Anatomy of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#38bdf8]">Armor.</span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-white/50 max-w-md">
            Engineered at the intersection of haute couture craftsmanship and elite athletic performance.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CRAFT_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#0a0c12] border border-white/10 hover:border-white/25 rounded-2xl p-8 transition-all duration-300 group hover:shadow-2xl overflow-hidden"
              >
                {/* Ambient Highlight */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none"
                  style={{ backgroundColor: item.color }}
                />

                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border bg-[#0f1118]"
                    style={{ borderColor: `${item.color}40` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <span
                    className="font-mono text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full border bg-black/40"
                    style={{ color: item.color, borderColor: `${item.color}30` }}
                  >
                    {item.tag}
                  </span>
                </div>

                <span className="font-mono text-xs uppercase tracking-widest text-white/50 block mb-1">
                  {item.subtitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-white/40">
                  <span>SPECS // VERIFIED</span>
                  <span className="text-white group-hover:translate-x-1 transition-transform">
                    EXPLORE LAB TEST →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
