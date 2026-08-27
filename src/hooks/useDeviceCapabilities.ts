'use client';

import { useState, useEffect } from 'react';
import { DeviceSignals } from '@/types';

/**
 * PRODUCTION NOTE:
 * The real production version of this turntable frame sequence requires a bespoke
 * 3D render pass (e.g. Blender / Cinema4D physical turntable render exported as
 * compressed AVIF/WebP image sequence or fragmented video scrub). This represents
 * a dedicated 3D production pipeline cost separate from the frontend codebase.
 *
 * To ensure high performance across diverse network environments (such as Bangladesh 3G/4G
 * mobile networks and mid-tier Android devices), this hook checks connection speed,
 * data saver mode, CPU cores, memory limits, and reduced-motion preferences.
 * When constrained, the app skips multi-frame downloading and serves a static hero.
 */
export function useDeviceCapabilities() {
  const [deviceSignals, setDeviceSignals] = useState<DeviceSignals>({
    isLowEnd: false,
    isSaveData: false,
    isSlowNetwork: false,
    prefersReducedMotion: false,
    effectiveType: '4g',
    deviceMemory: undefined,
    hardwareConcurrency: undefined,
    reason: undefined,
  });

  const [simulatedFallback, setSimulatedFallback] = useState<boolean>(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const checkCapabilities = () => {
      // 1. Check Reduced Motion preference
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const prefersReducedMotion = motionQuery.matches;

      // 2. Check Network Information API (if supported)
      // @ts-expect-error - navigator.connection is experimental in some TS libs
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      
      const isSaveData = Boolean(connection?.saveData);
      const effectiveType = connection?.effectiveType || '4g';
      const isSlowNetwork = isSaveData || effectiveType === 'slow-2g' || effectiveType === '2g' || effectiveType === '3g';

      // 3. Check Hardware Constraints (Memory & CPU cores)
      // @ts-expect-error - navigator.deviceMemory is standard in Chrome/Android
      const deviceMemory: number | undefined = navigator.deviceMemory;
      const hardwareConcurrency: number | undefined = navigator.hardwareConcurrency;

      // Flag as low-end if < 4GB RAM or < 4 CPU cores
      const isLowRam = typeof deviceMemory === 'number' && deviceMemory < 4;
      const isLowCpu = typeof hardwareConcurrency === 'number' && hardwareConcurrency < 4;
      const isLowEndHardware = isLowRam || isLowCpu;

      // Determine reason if fallback is triggered
      let reason: string | undefined;
      if (prefersReducedMotion) reason = 'Prefers Reduced Motion';
      else if (isSaveData) reason = 'Data Saver Mode Active';
      else if (isSlowNetwork) reason = `Constrained Network (${effectiveType.toUpperCase()})`;
      else if (isLowRam) reason = `Low Device RAM (${deviceMemory}GB)`;
      else if (isLowCpu) reason = `Low CPU Concurrency (${hardwareConcurrency} cores)`;

      const shouldFallback = prefersReducedMotion || isSlowNetwork || isLowEndHardware;

      setDeviceSignals({
        isLowEnd: shouldFallback,
        isSaveData,
        isSlowNetwork,
        prefersReducedMotion,
        effectiveType,
        deviceMemory,
        hardwareConcurrency,
        reason,
      });
    };

    checkCapabilities();

    // Listen for changes in reduced motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => checkCapabilities();
    motionQuery.addEventListener('change', handleMotionChange);

    // Listen for connection changes if available
    // @ts-expect-error - connection event listener
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection) {
      connection.addEventListener('change', checkCapabilities);
    }

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      if (connection) {
        connection.removeEventListener('change', checkCapabilities);
      }
    };
  }, []);

  const shouldTriggerFallback = isClient && (deviceSignals.isLowEnd || simulatedFallback);

  return {
    deviceSignals,
    shouldTriggerFallback,
    simulatedFallback,
    setSimulatedFallback,
    isClient,
  };
}
