'use client';

import { useState } from 'react';
import { JerseyKit } from '@/types';
import { X, Check, Sparkles, Shield } from 'lucide-react';

interface CustomizerModalProps {
  kit: JerseyKit | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (customization: {
    playerName: string;
    playerNumber: string;
    armBadge: string;
  }) => void;
}

export default function CustomizerModal({
  kit,
  isOpen,
  onClose,
  onConfirm,
}: CustomizerModalProps) {
  const [playerName, setPlayerName] = useState('VALIANT');
  const [playerNumber, setPlayerNumber] = useState('10');
  const [armBadge, setArmBadge] = useState('CHAMPIONS STAR');

  if (!isOpen || !kit) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      playerName: (playerName.trim() || 'AURA').toUpperCase(),
      playerNumber: playerNumber.trim() || '10',
      armBadge,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl bg-[#0b0d14] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 text-white overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
          </div>
          <div>
            <span className="font-mono text-[10px] text-[#d4af37] uppercase tracking-widest block">
              ATELIER BESPOKE STUDIO
            </span>
            <h3 className="font-serif font-black text-xl sm:text-2xl uppercase">
              Personalize {kit.name}
            </h3>
          </div>
        </div>

        {/* 2-Column Layout: Live Preview on Left, Form Controls on Right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          
          {/* Live Back-of-Jersey Preview Box */}
          <div className="relative aspect-[3/4] bg-[#07080c] border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-radial from-[#d4af37]/10 to-transparent pointer-events-none" />
            
            <div className="w-full flex flex-col items-center z-10">
              <span className="font-mono text-[9px] text-[#d4af37] tracking-widest uppercase mb-4">
                {armBadge}
              </span>
              
              {/* Customized Player Name */}
              <span className="font-serif font-black text-lg sm:text-xl text-white tracking-[0.25em] uppercase break-all px-2">
                {playerName.toUpperCase() || 'YOUR NAME'}
              </span>

              {/* Customized Player Number */}
              <span className="font-serif font-black text-6xl sm:text-7xl text-[#d4af37] tracking-tighter my-2 drop-shadow-[0_4px_12px_rgba(212,175,55,0.4)]">
                {playerNumber || '00'}
              </span>

              <span className="font-mono text-[8px] text-white/40 tracking-widest mt-2 uppercase">
                • MORE THAN FABRIC •
              </span>
            </div>
          </div>

          {/* Form Inputs */}
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            
            {/* Player Name Input */}
            <div>
              <label htmlFor="custom-player-name" className="block text-white/60 uppercase tracking-wider mb-1 text-[11px]">
                Name on Back (Max 12 Chars)
              </label>
              <input
                id="custom-player-name"
                name="playerName"
                type="text"
                maxLength={12}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value.toUpperCase())}
                placeholder="E.G. IMMORTAL"
                className="w-full bg-[#121520] border border-white/15 rounded-lg px-3 py-2.5 text-white font-bold tracking-widest focus:outline-none focus:border-[#d4af37] uppercase"
              />
            </div>

            {/* Player Number Input */}
            <div>
              <label htmlFor="custom-player-number" className="block text-white/60 uppercase tracking-wider mb-1 text-[11px]">
                Number (0 - 99)
              </label>
              <input
                id="custom-player-number"
                name="playerNumber"
                type="number"
                min={0}
                max={99}
                value={playerNumber}
                onChange={(e) => setPlayerNumber(e.target.value.slice(0, 2))}
                placeholder="10"
                className="w-full bg-[#121520] border border-white/15 rounded-lg px-3 py-2.5 text-white font-bold tracking-widest focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            {/* Sleeve Badge Option */}
            <div>
              <label htmlFor="custom-arm-badge" className="block text-white/60 uppercase tracking-wider mb-1 text-[11px]">
                Arm Sleeve Badge
              </label>
              <select
                id="custom-arm-badge"
                name="armBadge"
                value={armBadge}
                onChange={(e) => setArmBadge(e.target.value)}
                className="w-full bg-[#121520] border border-white/15 rounded-lg px-3 py-2.5 text-white font-bold focus:outline-none focus:border-[#d4af37]"
              >
                <option value="CHAMPIONS STAR">★ Champions Gold Star</option>
                <option value="CAPTAIN ARMBAND">© Atelier Captain Patch</option>
                <option value="RESPECT BADGE">◆ 2026 Fair Play Emblem</option>
                <option value="NONE">None (Clean Sleeve)</option>
              </select>
            </div>

            {/* Submit & Cancel */}
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 uppercase font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-lg bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-black uppercase shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Save Kit</span>
              </button>
            </div>

          </form>

        </div>

      </div>

    </div>
  );
}
