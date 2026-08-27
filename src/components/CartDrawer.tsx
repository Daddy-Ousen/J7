'use client';

import { useState } from 'react';
import { CartItem } from '@/types';
import { X, Trash2, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  currency: 'BDT' | 'USD' | 'EUR' | 'GBP';
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number | null>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  if (!isOpen) return null;

  const calculateSubtotalBDT = () =>
    items.reduce((acc, item) => acc + item.kit.priceBDT * item.quantity, 0);

  const subtotalBDT = calculateSubtotalBDT();
  const discountAmountBDT = appliedDiscount ? Math.round(subtotalBDT * (appliedDiscount / 100)) : 0;
  const totalBDT = Math.max(0, subtotalBDT - discountAmountBDT);

  const formatPrice = (bdtAmount: number) => {
    switch (currency) {
      case 'BDT':
        return `৳${bdtAmount.toLocaleString()}`;
      case 'EUR':
        return `€${Math.round((bdtAmount / 105) * 0.92)}`;
      case 'GBP':
        return `£${Math.round((bdtAmount / 105) * 0.79)}`;
      case 'USD':
      default:
        return `$${Math.round(bdtAmount / 105)}`;
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA2026' || promoCode.trim().toUpperCase() === 'FAITH10') {
      setAppliedDiscount(15);
    } else {
      alert('Code invalid. Try "AURA2026" for 15% off.');
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
        
        {/* Drawer Panel */}
        <div className="relative w-full max-w-md bg-[#090b10] border-l border-white/15 h-full flex flex-col justify-between text-white shadow-2xl p-6 sm:p-8 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <h3 className="font-serif font-black text-lg sm:text-xl uppercase tracking-wider">
                Locker Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-white/40 space-y-3">
                <Sparkles className="w-8 h-8 text-[#d4af37]/40" />
                <p className="font-mono text-xs uppercase tracking-wider">Your Locker is Empty</p>
                <p className="text-xs text-white/50 max-w-xs">
                  Select your size and kit from the Locker Room drop to begin your matchday ritual.
                </p>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#0f1118] border border-white/10 rounded-xl p-4 flex flex-col gap-2 relative group"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] text-[#d4af37] uppercase tracking-widest block">
                        {item.kit.edition}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-white">{item.kit.name}</h4>
                      <p className="font-mono text-xs text-[#d4af37] font-bold mt-0.5">
                        {formatPrice(item.kit.priceBDT)}
                      </p>
                    </div>

                    <button
                      onClick={() => onRemoveItem(idx)}
                      className="text-white/30 hover:text-red-400 p-1 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Size & Customization Pills */}
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] pt-1">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-white font-bold">
                      SIZE: {item.size}
                    </span>
                    {item.customization && (
                      <>
                        <span className="px-2 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37] font-bold">
                          #{item.customization.playerNumber} {item.customization.playerName}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-400">
                          {item.customization.armBadge}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Quantity Modifier */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-xs">
                    <span className="text-white/40 text-[10px]">QUANTITY</span>
                    <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded px-2 py-0.5">
                      <button
                        onClick={() => onUpdateQuantity(idx, -1)}
                        className="text-white/60 hover:text-white px-1 font-bold"
                      >
                        -
                      </button>
                      <span className="font-bold text-white px-1">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(idx, 1)}
                        className="text-white/60 hover:text-white px-1 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Bottom Checkout & Subtotal Section */}
          {items.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-4 font-mono">
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <label htmlFor="promo-code-input" className="sr-only">
                  Promo Code
                </label>
                <input
                  id="promo-code-input"
                  name="promoCode"
                  type="text"
                  aria-label="Enter promotional discount code"
                  placeholder="PROMO CODE (e.g. AURA2026)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-[#121520] border border-white/10 rounded-lg px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  aria-label="Apply discount promo code"
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-xs font-bold uppercase cursor-pointer"
                >
                  Apply
                </button>
              </form>

              {/* Price Calculation Breakdown */}
              <div className="space-y-1.5 text-xs text-white/70">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white font-bold">{formatPrice(subtotalBDT)}</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between text-emerald-400">
                    <span>VIP Member Discount ({appliedDiscount}%):</span>
                    <span>-{formatPrice(discountAmountBDT)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/50 text-[11px]">
                  <span>Courier Shipping (Bangladesh & Global):</span>
                  <span className="text-emerald-400 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-sm text-white font-black border-t border-white/10 pt-2">
                  <span className="text-[#d4af37]">Total:</span>
                  <span className="text-[#d4af37] text-base">{formatPrice(totalBDT)}</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={() => setCheckoutModalOpen(true)}
                className="w-full py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-mono font-black text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 shadow-xl shadow-[#d4af37]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed To Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-white/40 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>SSL Encrypted Checkout • Authenticity Certificate Included</span>
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Non-Functional Checkout Prototype Stub Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg bg-[#0c0e16] border border-white/20 rounded-2xl p-6 sm:p-8 text-white shadow-2xl">
            <button
              onClick={() => setCheckoutModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 mx-auto flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <span className="font-mono text-[10px] text-[#d4af37] tracking-widest uppercase block">
                PROTOTYPE INTERACTION STUB
              </span>

              <h3 className="font-serif font-black text-2xl uppercase">
                Order Simulation Ready
              </h3>

              <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm mx-auto">
                This is a visual and interaction prototype of the <strong className="text-white">AURA ATELIER</strong> brand experience. Checkout integration is stubbed out for prototype evaluation.
              </p>

              <div className="p-4 rounded-xl bg-[#07080c] border border-white/10 font-mono text-xs text-left space-y-2">
                <div className="flex justify-between text-white/50">
                  <span>Order Items:</span>
                  <span className="text-white">{items.length} Kits</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Total Amount:</span>
                  <span className="text-[#d4af37] font-bold">{formatPrice(totalBDT)}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Destination:</span>
                  <span className="text-white">Express Priority</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClearCart();
                  setCheckoutModalOpen(false);
                  onClose();
                  alert('Thank you! Prototype simulated order logged.');
                }}
                className="w-full py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#0a0c10] font-mono font-bold text-xs uppercase tracking-widest"
              >
                Complete Simulation & Empty Bag
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
