'use client';

import { Camera, MapPin, Sparkles } from 'lucide-react';

const CULTURE_MOMENTS = [
  {
    title: 'THE MATCHDAY PILGRIMAGE',
    location: 'DHAKA // NATIONAL STADIUM',
    tag: 'STREET CULTURE',
    caption: 'Tunnels filled with flare smoke as supporters gather three hours before kickoff.',
    bgGrad: 'from-amber-950/40 via-[#0a0c10] to-[#0a0c10]',
    accent: '#d4af37',
  },
  {
    title: 'IN THE 94TH MINUTE',
    location: 'SECTOR 4 // SUPPORTERS TERRACE',
    tag: 'EUPHORIA',
    caption: 'The moment the ball crosses the goal line. Decibels shatter the cold evening air.',
    bgGrad: 'from-emerald-950/40 via-[#0a0c10] to-[#0a0c10]',
    accent: '#10b981',
  },
  {
    title: 'THE STREETWEAR CROSSOVER',
    location: 'OLD TOWN // ATELIER ARCHIVE',
    tag: 'OFF-PITCH EDITORIAL',
    caption: 'Paired with tailored trousers and heavy outerwear. The jersey as contemporary high fashion.',
    bgGrad: 'from-sky-950/40 via-[#0a0c10] to-[#0a0c10]',
    accent: '#38bdf8',
  },
];

export default function CultureGallery() {
  return (
    <section id="culture" className="relative py-28 bg-[#060709] border-t border-white/10 overflow-hidden">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d4af37] tracking-[0.3em] uppercase mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>05 // MATCHDAY & STREET CULTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white uppercase">
              The Living <span className="text-[#d4af37]">Atmosphere.</span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-white/50 max-w-md">
            Documenting the raw emotion of supporters from the stadium terraces to the metropolitan streets.
          </p>
        </div>

        {/* Culture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CULTURE_MOMENTS.map((item, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl bg-gradient-to-b ${item.bgGrad} border border-white/10 hover:border-white/30 p-6 flex flex-col justify-between h-96 transition-all duration-300 group hover:shadow-2xl overflow-hidden`}
            >
              <div className="flex items-center justify-between z-10">
                <span className="font-mono text-[10px] font-bold tracking-widest text-[#d4af37] bg-black/60 border border-white/10 px-2.5 py-1 rounded-full">
                  {item.tag}
                </span>
                <span className="font-mono text-[10px] text-white/50 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-white/40" />
                  {item.location}
                </span>
              </div>

              {/* Decorative Jersey Silhouette Icon / Framing */}
              <div className="my-auto flex items-center justify-center opacity-20 group-hover:opacity-35 transition-opacity">
                <Sparkles className="w-20 h-20" style={{ color: item.accent }} />
              </div>

              <div className="z-10 pt-4 border-t border-white/10">
                <h3 className="font-serif font-bold text-lg text-white mb-1 group-hover:text-[#d4af37] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-white/60 font-sans leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
