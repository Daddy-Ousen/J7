export interface JerseyKit {
  id: string;
  name: string;
  subtitle: string;
  edition: string;
  priceBDT: number;
  priceUSD: number;
  badge: string;
  accentColor: string;
  bgSpotlight: string;
  description: string;
  silhouette: string;
  features: string[];
  inStock: boolean;
}

export interface CartItem {
  kit: JerseyKit;
  size: string;
  customization?: {
    playerName: string;
    playerNumber: string;
    armBadge: string;
  };
  quantity: number;
}

export interface DeviceSignals {
  isLowEnd: boolean;
  isSaveData: boolean;
  isSlowNetwork: boolean;
  prefersReducedMotion: boolean;
  effectiveType: string;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  reason?: string;
}
