import { useEffect, useState } from 'react';

export interface PerformanceProfile {
  isMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  dpr: [number, number];
  particleScale: number;
  enablePostProcessing: boolean;
}

export function usePerformanceMode(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(() => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        isLowPower: false,
        prefersReducedMotion: false,
        dpr: [1, 1.75],
        particleScale: 1,
        enablePostProcessing: true,
      };
    }

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
    const isLowPower = isMobile || cores <= 4 || memory <= 4;

    return {
      isMobile,
      isLowPower,
      prefersReducedMotion,
      dpr: isLowPower ? [1, 1.25] : [1, 1.75],
      particleScale: prefersReducedMotion ? 0.35 : isMobile ? 0.45 : isLowPower ? 0.65 : 1,
      enablePostProcessing: !isLowPower && !prefersReducedMotion,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const evaluate = () => {
      const isMobile = window.innerWidth < 768;
      const prefersReducedMotion = motionQuery.matches;
      const cores = navigator.hardwareConcurrency || 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8;
      const isLowPower = isMobile || cores <= 4 || memory <= 4;

      setProfile({
        isMobile,
        isLowPower,
        prefersReducedMotion,
        dpr: isLowPower ? [1, 1.25] : [1, 1.75],
        particleScale: prefersReducedMotion ? 0.35 : isMobile ? 0.45 : isLowPower ? 0.65 : 1,
        enablePostProcessing: !isLowPower && !prefersReducedMotion,
      });
    };

    window.addEventListener('resize', evaluate, { passive: true });
    motionQuery.addEventListener('change', evaluate);
    return () => {
      window.removeEventListener('resize', evaluate);
      motionQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return profile;
}
