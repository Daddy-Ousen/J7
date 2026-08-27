'use client';

import { useState, useEffect } from 'react';
import { Shield, Sparkles, Send, Check, Globe, Code, ArrowUp } from 'lucide-react';

interface FooterProps {
  currency: 'BDT' | 'USD' | 'EUR' | 'GBP';
  onCurrencyChange: (c: 'BDT' | 'USD' | 'EUR' | 'GBP') => void;
}

export default function Footer({ currency, onCurrencyChange }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 18,
    minutes: 42,
    seconds: 15,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#040507] border-t border-white/10 text-white overflow-hidden pt-24 pb-12 font-sans">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-radial from-[#d4af37]/10 via-[#121622]/20 to-transparent blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-20">
        
        {/* Top Drop Countdown Banner */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0e111a] to-[#07090e] border border-white/15 p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d4af37] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CAPSULE 02 ACCESS WINDOW</span>
            </div>
            <h3 className="font-serif font-black text-2xl sm:text-4xl uppercase">
              The Next Drop Unlocks In:
            </h3>
            <p className="text-xs text-white/50 font-mono">
              Strict limited run of 150 serialized units per kit.
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 font-mono text-center">
            {[
              { label: 'DAYS', val: String(timeLeft.days).padStart(2, '0') },
              { label: 'HOURS', val: String(timeLeft.hours).padStart(2, '0') },
              { label: 'MINUTES', val: String(timeLeft.minutes).padStart(2, '0') },
              { label: 'SECONDS', val: String(timeLeft.seconds).padStart(2, '0') },
            ].map((unit, idx) => (
              <div
                key={idx}
                className="bg-[#06070a] border border-white/10 rounded-xl p-3 sm:p-4 min-w-[65px] sm:min-w-[80px]"
              >
                <span className="font-serif font-black text-xl sm:text-3xl text-[#d4af37] block">
                  {unit.val}
                </span>
                <span className="text-[9px] sm:text-[10px] text-white/40 font-bold tracking-widest uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* Middle Columns: Brand Manifesto, VIP Newsletter, Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#d4af37]" />
              </div>
              <span className="font-serif font-black tracking-widest text-lg uppercase">
                AURA ATELIER
              </span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              An independent sports couture atelier dedicated to honoring the sacred emotional weight of a football shirt. Woven from collective hope, engineered for matchday immortality.
            </p>
            <div className="font-mono text-[11px] text-[#d4af37] pt-2">
              DHAKA // TOKYO // MILANO
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3 font-mono text-xs text-white/60">
            <span className="font-bold text-white uppercase tracking-widest block text-[11px]">
              COLLECTIONS
            </span>
            <ul className="space-y-2">
              <li><a href="#hero" className="hover:text-[#d4af37] transition-colors">01 // The 360° Scrub</a></li>
              <li><a href="#locker-room" className="hover:text-[#d4af37] transition-colors">02 // The Icon Kits</a></li>
              <li><a href="#manifesto" className="hover:text-[#d4af37] transition-colors">03 // Emotional Manifesto</a></li>
              <li><a href="#craft" className="hover:text-[#d4af37] transition-colors">04 // HydroWeave Tech</a></li>
              <li><a href="#culture" className="hover:text-[#d4af37] transition-colors">05 // Street Culture</a></li>
            </ul>
          </div>

          {/* VIP Drop Early Access Form */}
          <div className="md:col-span-6 space-y-4">
            <span className="font-mono font-bold text-white uppercase tracking-widest block text-xs">
              VIP EARLY ACCESS DISPATCH
            </span>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              Receive secret priority pass links 30 minutes before general capsule release. Zero marketing spam.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-mono text-xs flex items-center gap-2">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>Priority Access Granted. Check your inbox for the secret pass.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="vip-email-input" className="sr-only">
                  VIP Email Address
                </label>
                <input
                  id="vip-email-input"
                  name="email"
                  type="email"
                  required
                  aria-label="VIP Early Access Email"
                  placeholder="ENTER YOUR EMAIL FOR VIP PASS"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-[#0e111a] border border-white/15 rounded-xl px-4 py-3 text-xs text-white font-mono uppercase focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  aria-label="Submit VIP Email"
                  className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-mono font-black text-xs uppercase rounded-xl tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>JOIN</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Technical Note & Legal Disclaimer */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[11px] text-white/40">
          
          <div className="flex items-center gap-2">
            <Code className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>
              ENGINEERING NOTE: Pre-rendered image sequence canvas scrub. In production, 3D turntable frames are rendered via Blender/C4D pipelines.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-white/60" />
              <select
                id="footer-currency-select"
                name="currency"
                aria-label="Select Store Currency in Footer"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as 'BDT' | 'USD' | 'EUR' | 'GBP')}
                className="bg-transparent text-white/70 hover:text-white border-b border-white/20 pb-0.5 cursor-pointer focus:outline-none"
              >
                <option value="BDT" className="bg-[#090b10]">BDT (৳)</option>
                <option value="USD" className="bg-[#090b10]">USD ($)</option>
                <option value="EUR" className="bg-[#090b10]">EUR (€)</option>
                <option value="GBP" className="bg-[#090b10]">GBP (£)</option>
              </select>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
