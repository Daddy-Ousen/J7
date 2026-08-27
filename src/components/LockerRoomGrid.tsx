'use client';

import { useState } from 'react';
import { JerseyKit } from '@/types';
import { Sparkles, Eye, SlidersHorizontal, ShoppingBag, Check, Shield } from 'lucide-react';

export const KITS_DATA: JerseyKit[] = [
  {
    id: 'aura-01-obsidian',
    name: 'Obsidian Noir',
    subtitle: 'The 2026 Home Icon Kit',
    edition: '01 // ICON HOME',
    priceBDT: 4800,
    priceUSD: 45,
    badge: '★ 3D GOLD CREST',
    accentColor: '#d4af37',
    bgSpotlight: 'from-[#d4af37]/15 via-[#181c26]/20 to-transparent',
    description:
      'Engineered with matte black jacquard micro-weave, gilded crest detailing, and aerodynamic side mesh channels. The sacred armor of matchday.',
    silhouette: 'obsidian',
    features: ['HydroWeave 240g', 'Thermo-Bonded Seams', 'Laser Spine Aeration', 'Recycled Marine Poly'],
    inStock: true,
  },
  {
    id: 'aura-02-alabaster',
    name: 'Aurora Alabaster',
    subtitle: 'The 2026 Away Vanguard Kit',
    edition: '02 // VANGUARD AWAY',
    priceBDT: 4800,
    priceUSD: 45,
    badge: '★ IRIDESCENT CYAN',
    accentColor: '#38bdf8',
    bgSpotlight: 'from-[#38bdf8]/15 via-[#131b26]/20 to-transparent',
    description:
      'Pristine marble alabaster base accented by spectral cyan micro-ribbing. Built for silent domination in hostile stadiums.',
    silhouette: 'alabaster',
    features: ['HydroWeave Light 210g', 'Anti-Static Weft', 'Silicone Vanguard Badge', 'Reflective Hem Tape'],
    inStock: true,
  },
  {
    id: 'aura-03-cyber-volt',
    name: 'Volt Cyber',
    subtitle: 'The 2026 Third Kinetic Kit',
    edition: '03 // THIRD KINETIC',
    priceBDT: 5200,
    priceUSD: 49,
    badge: '★ VOLT REACTIVE',
    accentColor: '#10b981',
    bgSpotlight: 'from-[#10b981]/15 via-[#13221c]/20 to-transparent',
    description:
      'High-contrast midnight slate electrified with radioactive volt speed streaks. Maximum visual impact under stadium floodlights.',
    silhouette: 'volt',
    features: ['High-Vis Volt Accents', 'Hexagonal Aeration', 'Reinforced Collar Rib', 'Dynamic Fit Mesh'],
    inStock: true,
  },
  {
    id: 'aura-04-solar-flare',
    name: 'Solar Flare',
    subtitle: 'The 2026 Goalkeeper Guardian Kit',
    edition: '04 // GUARDIAN KEEPER',
    priceBDT: 5400,
    priceUSD: 52,
    badge: '★ SOLAR AMBER',
    accentColor: '#f97316',
    bgSpotlight: 'from-[#f97316]/15 via-[#261913]/20 to-transparent',
    description:
      'Intense molten solar amber with geometric wing fractals across forearms. Padded elbow zones and anti-abrasion coating.',
    silhouette: 'solar',
    features: ['Impact Cushion Weave', 'HexaGrip Forearm Pattern', 'Extended Ribbed Cuffs', 'Thermal Regulation'],
    inStock: true,
  },
];

interface LockerRoomGridProps {
  onAddToCart: (kit: JerseyKit, size: string) => void;
  onOpenCustomizer: (kit: JerseyKit) => void;
  currency: 'BDT' | 'USD' | 'EUR' | 'GBP';
}

export default function LockerRoomGrid({
  onAddToCart,
  onOpenCustomizer,
  currency,
}: LockerRoomGridProps) {
  const [selectedKit, setSelectedKit] = useState<JerseyKit>(KITS_DATA[0]);
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [viewAngle, setViewAngle] = useState<'front' | 'back' | 'macro'>('front');
  const [addedToast, setAddedToast] = useState(false);

  const formatPrice = (kit: JerseyKit) => {
    switch (currency) {
      case 'BDT':
        return `৳${kit.priceBDT.toLocaleString()}`;
      case 'EUR':
        return `€${Math.round(kit.priceUSD * 0.92)}`;
      case 'GBP':
        return `£${Math.round(kit.priceUSD * 0.79)}`;
      case 'USD':
      default:
        return `$${kit.priceUSD}`;
    }
  };

  const handleAdd = () => {
    onAddToCart(selectedKit, selectedSize);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <section id="locker-room" className="relative py-28 bg-[#07080c] border-t border-white/10 overflow-hidden">
      
      {/* Dark Spotlight Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-radial ${selectedKit.bgSpotlight} blur-3xl opacity-50 transition-all duration-700`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d4af37] tracking-[0.3em] uppercase mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>02 // THE LOCKER ROOM DROP</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white uppercase">
              The 2026 <span className="text-[#d4af37]">Capsule.</span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-white/50 max-w-md">
            Four bespoke kit architectures engineered for matchday glory. Each piece individually numbered and authenticated.
          </p>
        </div>

        {/* Interactive Showcase Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Spotlight Preview Area */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            
            {/* Main Stage Card */}
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full rounded-2xl bg-[#0a0c12] border border-white/10 p-6 sm:p-10 flex flex-col justify-between overflow-hidden shadow-2xl group">
              
              {/* Overhead Spotlight Beam */}
              <div
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-500"
                style={{ backgroundColor: selectedKit.accentColor }}
              />

              {/* Top Card Badges */}
              <div className="flex items-center justify-between z-10">
                <span
                  className="font-mono text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 rounded-full border bg-black/60 backdrop-blur-md"
                  style={{ color: selectedKit.accentColor, borderColor: `${selectedKit.accentColor}40` }}
                >
                  {selectedKit.edition}
                </span>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  IN STOCK // DROP 01
                </span>
              </div>

              {/* Central Dynamic Jersey Rendering Component */}
              <div className="relative my-auto flex items-center justify-center py-6">
                <JerseySilhouette
                  type={selectedKit.silhouette}
                  accent={selectedKit.accentColor}
                  view={viewAngle}
                />
              </div>

              {/* Bottom Card Controls: View Angle Switcher */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 z-10">
                <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs">
                  <span className="text-white/40 hidden sm:inline">VIEW:</span>
                  {(['front', 'back', 'macro'] as const).map((angle) => (
                    <button
                      key={angle}
                      onClick={() => setViewAngle(angle)}
                      className={`px-3 py-1 rounded-md font-bold uppercase transition-all ${
                        viewAngle === angle
                          ? 'bg-white/20 text-white border border-white/30'
                          : 'bg-white/5 text-white/50 hover:text-white'
                      }`}
                    >
                      {angle}
                    </button>
                  ))}
                </div>

                <span className="font-mono text-xs text-white/40">
                  REF: {selectedKit.id.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Thumbnail Kit Selector Pills */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {KITS_DATA.map((kit) => {
                const isActive = selectedKit.id === kit.id;
                return (
                  <button
                    key={kit.id}
                    onClick={() => setSelectedKit(kit)}
                    className={`p-3 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between h-24 ${
                      isActive
                        ? 'bg-[#12151f] border-white/40 shadow-lg scale-[1.02]'
                        : 'bg-[#090b10] border-white/10 hover:border-white/20 text-white/60 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: kit.accentColor }}
                      />
                      <span className="font-mono text-[9px] text-white/40">
                        {kit.edition.split(' ')[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-serif font-bold text-xs sm:text-sm text-white truncate">
                        {kit.name}
                      </p>
                      <p className="font-mono text-[10px] text-[#d4af37]">
                        {formatPrice(kit)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Right Column: Kit Specs, Customization & Purchase Actions */}
          <div className="lg:col-span-5 flex flex-col gap-6 bg-[#0a0c12] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
            
            <div>
              <span className="font-mono text-xs tracking-widest text-[#d4af37] uppercase block mb-1">
                {selectedKit.subtitle}
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif font-black text-white uppercase tracking-tight">
                {selectedKit.name}
              </h3>
              <p className="text-2xl font-mono font-bold text-[#d4af37] mt-2">
                {formatPrice(selectedKit)}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#94a3b8] font-sans leading-relaxed border-t border-white/10 pt-4">
              {selectedKit.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-white/60 uppercase tracking-wider">Select Size</span>
                <button
                  onClick={() => alert("Size Chart: S (38\"), M (40\"), L (42\"), XL (44\"), XXL (46\") - Athletic Slim Fit")}
                  className="text-[#d4af37] underline hover:text-[#f5e296] text-[11px]"
                >
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2 font-mono text-xs font-bold">
                {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 rounded-lg border transition-all ${
                      selectedSize === sz
                        ? 'bg-[#d4af37] text-black border-[#d4af37] font-black shadow-md'
                        : 'bg-white/5 border-white/10 text-white hover:border-white/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Feature Pills */}
            <div className="space-y-2 font-mono text-xs border-y border-white/10 py-4">
              <span className="text-white/40 text-[10px] uppercase tracking-widest block">
                Kit Architecture
              </span>
              <div className="grid grid-cols-2 gap-2">
                {selectedKit.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-white/80 text-[11px]">
                    <Check className="w-3.5 h-3.5 text-[#d4af37] flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              
              {/* Add to Locker (Cart) */}
              <button
                onClick={handleAdd}
                className="w-full py-4 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-mono font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 shadow-xl shadow-[#d4af37]/25 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{addedToast ? '✓ Added To Locker!' : `Add To Locker // ${selectedSize}`}</span>
              </button>

              {/* Customize Name & Number Modal Trigger */}
              <button
                onClick={() => onOpenCustomizer(selectedKit)}
                className="w-full py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs sm:text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#d4af37]" />
                <span>Personalize Name & Number</span>
              </button>

            </div>

            <p className="font-mono text-[10px] text-white/40 text-center">
              ✓ Free Express Shipping across Bangladesh & Global Courier • 14-Day Fit Guarantee
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

/**
 * Procedural SVG Jersey Viewer Component for the Locker Room
 */
function JerseySilhouette({
  type,
  accent,
  view,
}: {
  type: string;
  accent: string;
  view: 'front' | 'back' | 'macro';
}) {
  const baseColor =
    type === 'alabaster'
      ? '#f1f5f9'
      : type === 'volt'
      ? '#172033'
      : type === 'solar'
      ? '#7c2d12'
      : '#0f1117';

  const textColor = type === 'alabaster' ? '#0f172a' : '#ffffff';

  if (view === 'macro') {
    return (
      <div className="relative w-72 h-72 rounded-2xl overflow-hidden border border-white/20 bg-[#090b10] flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
        <div className="absolute inset-0 bg-radial from-white/5 to-transparent" />
        <div className="w-20 h-24 rounded-lg border-2 border-[#d4af37] bg-black/80 flex flex-col items-center justify-center p-2 mb-3 shadow-lg shadow-[#d4af37]/20">
          <Shield className="w-8 h-8 text-[#d4af37]" />
          <span className="font-serif font-black text-xs text-[#d4af37] mt-1">AURA</span>
        </div>
        <span className="font-mono text-xs text-[#d4af37] font-bold uppercase tracking-wider">
          3D High-Density Silicone Crest
        </span>
        <p className="font-mono text-[10px] text-white/60 mt-1">
          Thermo-welded 0.8mm relief with metallic micro-foil stamping.
        </p>
      </div>
    );
  }

  const isBack = view === 'back';

  return (
    <div className="relative w-64 sm:w-80 h-72 sm:h-96 flex items-center justify-center animate-fadeIn">
      <svg
        viewBox="0 0 300 360"
        className="w-full h-full drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient id={`grad-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color={baseColor} />
            <stop offset="60%" stop-color={type === 'alabaster' ? '#cbd5e1' : '#05070a'} />
            <stop offset="100%" stop-color={type === 'alabaster' ? '#94a3b8' : '#000000'} />
          </linearGradient>

          <pattern id="mesh-grid" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="0.8" fill={accent} opacity="0.15" />
          </pattern>
        </defs>

        {/* Torso & Sleeves Silhouette */}
        <path
          d="
            M 100 40 
            Q 150 55 200 40 
            L 260 70 
            L 285 130 
            L 245 145 
            L 230 110 
            L 225 300 
            Q 150 315 75 300 
            L 70 110 
            L 55 145 
            L 15 130 
            L 40 70 
            Z
          "
          fill={`url(#grad-${type})`}
          stroke={accent}
          strokeWidth="1.5"
        />

        {/* Mesh Texture */}
        <path
          d="
            M 100 40 
            Q 150 55 200 40 
            L 260 70 
            L 285 130 
            L 245 145 
            L 230 110 
            L 225 300 
            Q 150 315 75 300 
            L 70 110 
            L 55 145 
            L 15 130 
            L 40 70 
            Z
          "
          fill="url(#mesh-grid)"
        />

        {/* Dynamic Accents based on kit type */}
        {type === 'volt' && (
          <path
            d="M 60 80 L 240 260 L 220 280 L 40 100 Z"
            fill={accent}
            opacity="0.25"
          />
        )}
        {type === 'solar' && (
          <path
            d="M 150 60 L 220 300 L 80 300 Z"
            fill={accent}
            opacity="0.15"
          />
        )}

        {/* Ribbed Collar */}
        <path
          d="M 100 40 Q 150 75 200 40 Q 150 60 100 40 Z"
          fill={accent}
        />

        {/* Sleeve Cuffs */}
        <path d="M 285 130 L 245 145 L 248 152 L 288 137 Z" fill={accent} />
        <path d="M 15 130 L 55 145 L 52 152 L 12 137 Z" fill={accent} />

        {/* Front Details */}
        {!isBack && (
          <g>
            {/* Crest on Chest */}
            <g transform="translate(105, 100)">
              <polygon points="0,-12 12,0 0,12 -12,0" fill={accent} />
              <text x="0" y="4" textAnchor="middle" fill="#000000" fontSize="8" fontWeight="bold">A</text>
            </g>

            {/* Brand Logo Right Chest */}
            <g transform="translate(195, 100)">
              <circle cx="0" cy="0" r="6" fill="none" stroke={accent} strokeWidth="1.5" />
            </g>

            {/* Sponsor Typography */}
            <text
              x="150"
              y="180"
              textAnchor="middle"
              fill={accent}
              fontFamily="sans-serif"
              fontSize="20"
              fontWeight="900"
              letterSpacing="6"
            >
              A U R A
            </text>
            <text
              x="150"
              y="198"
              textAnchor="middle"
              fill={textColor}
              opacity="0.6"
              fontFamily="monospace"
              fontSize="7"
              fontWeight="bold"
              letterSpacing="3"
            >
              ATELIER LAB
            </text>
          </g>
        )}

        {/* Back Details */}
        {isBack && (
          <g>
            <text
              x="150"
              y="120"
              textAnchor="middle"
              fill={accent}
              fontFamily="sans-serif"
              fontSize="16"
              fontWeight="900"
              letterSpacing="4"
            >
              IMMORTAL
            </text>
            <text
              x="150"
              y="220"
              textAnchor="middle"
              fill={accent}
              fontFamily="sans-serif"
              fontSize="80"
              fontWeight="900"
            >
              10
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
