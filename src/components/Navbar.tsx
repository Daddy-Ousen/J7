'use client';

import { useState, useEffect } from 'react';
import { Volume2, VolumeX, ShoppingBag, Shield, Cpu, Wifi } from 'lucide-react';
import { audioEngine } from '@/utils/audioSynthesizer';
import { DeviceSignals } from '@/types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  deviceSignals: DeviceSignals;
  simulatedFallback: boolean;
  onToggleFallback: () => void;
  currency: 'BDT' | 'USD' | 'EUR' | 'GBP';
  onCurrencyChange: (c: 'BDT' | 'USD' | 'EUR' | 'GBP') => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  deviceSignals,
  simulatedFallback,
  onToggleFallback,
  currency,
  onCurrencyChange,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [showTelemetry, setShowTelemetry] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    if (audioEngine) {
      const active = audioEngine.toggle();
      setIsAudioActive(active);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#090a0f]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#060709]/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Crest */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#d4af37] via-[#997b20] to-[#59440c] p-[1px] shadow-lg shadow-[#d4af37]/10 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0a0c10] rounded-[7px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#d4af37]" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-black tracking-[0.25em] text-white text-sm sm:text-base uppercase group-hover:text-[#d4af37] transition-colors">
                Aura Atelier
              </span>
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#94a3b8] uppercase">
                Est. 2026 // Icon Series
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-widest text-white/70">
            <a href="#hero" className="hover:text-[#d4af37] transition-colors">01 // THE SCRUB</a>
            <a href="#locker-room" className="hover:text-[#d4af37] transition-colors">02 // LOCKER ROOM</a>
            <a href="#manifesto" className="hover:text-[#d4af37] transition-colors">03 // MANIFESTO</a>
            <a href="#craft" className="hover:text-[#d4af37] transition-colors">04 // CRAFT</a>
            <a href="#culture" className="hover:text-[#d4af37] transition-colors">05 // CULTURE</a>
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Currency Selector */}
            <select
              id="navbar-currency-select"
              name="currency"
              aria-label="Select Store Currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as 'BDT' | 'USD' | 'EUR' | 'GBP')}
              className="hidden sm:block bg-[#12151e] text-[#d4af37] border border-white/10 rounded px-2 py-1 text-[11px] font-mono focus:outline-none focus:border-[#d4af37] cursor-pointer"
            >
              <option value="BDT">BDT ৳</option>
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
            </select>

            {/* Audio Atmosphere Synthesizer Button */}
            <button
              onClick={handleAudioToggle}
              title={isAudioActive ? "Mute Stadium Atmosphere" : "Enable Stadium Atmosphere (Web Audio API)"}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-mono transition-all duration-300 ${
                isAudioActive
                  ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/20'
              }`}
            >
              {isAudioActive ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span className="hidden sm:inline text-[10px] tracking-wider">AUDIO ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline text-[10px] tracking-wider">ATMOSPHERE</span>
                </>
              )}
            </button>

            {/* Device Telemetry / Fallback Simulation Toggle */}
            <button
              onClick={() => setShowTelemetry(!showTelemetry)}
              title="Inspect Device Capabilities & Low-End Fallback Engine"
              className={`p-2 rounded-lg border text-xs transition-colors ${
                deviceSignals.isLowEnd || simulatedFallback
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
            </button>

            {/* Locker Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] px-3.5 py-1.5 rounded-lg font-mono font-bold text-xs tracking-wider transition-all duration-300 shadow-lg shadow-[#d4af37]/20"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">LOCKER</span>
              {cartCount > 0 && (
                <span className="bg-[#0a0c10] text-[#d4af37] text-[10px] px-1.5 py-0.5 rounded-full font-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Telemetry & Device Capability Flyout Drawer */}
      {showTelemetry && (
        <div className="fixed top-20 right-4 z-50 w-80 bg-[#0d0f15]/95 border border-white/15 backdrop-blur-xl rounded-xl p-4 shadow-2xl text-xs font-mono text-white animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="font-bold text-[#d4af37] flex items-center gap-2">
              <Wifi className="w-3.5 h-3.5" /> DEVICE TELEMETRY
            </span>
            <button
              onClick={() => setShowTelemetry(false)}
              className="text-white/40 hover:text-white text-sm"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2 text-[11px] text-white/80">
            <div className="flex justify-between">
              <span className="text-white/40">Connection:</span>
              <span className="text-emerald-400 font-bold">{deviceSignals.effectiveType.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Data Saver:</span>
              <span>{deviceSignals.isSaveData ? 'ENABLED' : 'DISABLED'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">CPU Cores:</span>
              <span>{deviceSignals.hardwareConcurrency ? `${deviceSignals.hardwareConcurrency} Cores` : 'Unknown'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Device RAM:</span>
              <span>{deviceSignals.deviceMemory ? `${deviceSignals.deviceMemory} GB` : 'Standard'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Reduced Motion:</span>
              <span>{deviceSignals.prefersReducedMotion ? 'ACTIVE' : 'NO'}</span>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="text-amber-300 font-semibold">Simulate Low-End / 3G:</span>
                <button
                  onClick={onToggleFallback}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors ${
                    simulatedFallback
                      ? 'bg-amber-500 text-black'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {simulatedFallback ? 'FORCED ON' : 'AUTO'}
                </button>
              </div>
              <p className="text-[10px] text-white/50 leading-relaxed">
                Toggle to test the first-class static hero fallback path built for constrained connections and low-spec devices.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
