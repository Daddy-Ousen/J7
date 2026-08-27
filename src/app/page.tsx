'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroScrub from '@/components/HeroScrub';
import LockerRoomGrid from '@/components/LockerRoomGrid';
import BrandManifesto from '@/components/BrandManifesto';
import TechAnatomy from '@/components/TechAnatomy';
import CultureGallery from '@/components/CultureGallery';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import CustomizerModal from '@/components/CustomizerModal';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { CartItem, JerseyKit } from '@/types';

export default function HomePage() {
  const { deviceSignals, shouldTriggerFallback, simulatedFallback, setSimulatedFallback } =
    useDeviceCapabilities();

  const [currency, setCurrency] = useState<'BDT' | 'USD' | 'EUR' | 'GBP'>('BDT');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [customizerKit, setCustomizerKit] = useState<JerseyKit | null>(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  // Cart operations
  const handleAddToCart = (kit: JerseyKit, size: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.kit.id === kit.id && item.size === size && !item.customization
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { kit, size, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Customizer operations
  const handleOpenCustomizer = (kit: JerseyKit) => {
    setCustomizerKit(kit);
    setIsCustomizerOpen(true);
  };

  const handleSaveCustomization = (customization: {
    playerName: string;
    playerNumber: string;
    armBadge: string;
  }) => {
    if (!customizerKit) return;
    setCartItems((prev) => [
      ...prev,
      {
        kit: customizerKit,
        size: 'L',
        customization,
        quantity: 1,
      },
    ]);
    setIsCartOpen(true);
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <main className="min-h-screen bg-[#060709] text-white selection:bg-[#d4af37] selection:text-black">
      
      {/* Top Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        deviceSignals={deviceSignals}
        simulatedFallback={simulatedFallback}
        onToggleFallback={() => setSimulatedFallback(!simulatedFallback)}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      {/* 01. Hero Cinematic Scrub Section */}
      <HeroScrub
        deviceSignals={deviceSignals}
        shouldTriggerFallback={shouldTriggerFallback}
        simulatedFallback={simulatedFallback}
      />

      {/* 02. The Locker Room Drop Grid */}
      <LockerRoomGrid
        onAddToCart={handleAddToCart}
        onOpenCustomizer={handleOpenCustomizer}
        currency={currency}
      />

      {/* 03. Emotional Brand Manifesto */}
      <BrandManifesto />

      {/* 04. Technical Anatomy & Craft */}
      <TechAnatomy />

      {/* 05. Matchday & Street Culture Gallery */}
      <CultureGallery />

      {/* 06. VIP Early Access & Footer */}
      <Footer currency={currency} onCurrencyChange={setCurrency} />

      {/* Slide-out Locker Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        currency={currency}
      />

      {/* Kit Customizer Modal Stub */}
      <CustomizerModal
        kit={customizerKit}
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        onConfirm={handleSaveCustomization}
      />

    </main>
  );
}
