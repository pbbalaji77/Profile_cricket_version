import { useEffect, useState } from 'react';

export interface DeviceTier {
  isMobile: boolean;
  isLowEnd: boolean;
  enablePostprocessing: boolean;
  particleCount: number;
  dpr: [number, number];
}

export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>(() => computeTier());

  useEffect(() => {
    const onResize = () => setTier(computeTier());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return tier;
}

function computeTier(): DeviceTier {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      isLowEnd: false,
      enablePostprocessing: true,
      particleCount: 280,
      dpr: [1, 1.75],
    };
  }

  const isMobile = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
  const isLowEnd = isMobile || cores <= 4 || mem <= 4;

  return {
    isMobile,
    isLowEnd,
    enablePostprocessing: !isMobile && cores >= 4 && mem >= 4,
    particleCount: isMobile ? 80 : isLowEnd ? 150 : 280,
    dpr: isMobile ? [1, 1.25] : [1, 1.75],
  };
}
