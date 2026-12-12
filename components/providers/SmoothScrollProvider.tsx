'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePerformanceProfile } from '@/lib/performance-profile';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const settings = usePerformanceProfile();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

    if (!settings.enableSmoothScroll || window.innerWidth < 1024) {
      return;
    }

    const lenis = new Lenis({
      duration: settings.profile === 'high' ? 1.1 : 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId: number | null = null;
    let lastActiveTime = performance.now();

    const step = (time: number) => {
      lenis.raf(time);
      if (lenis.isScrolling || time - lastActiveTime < 180) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    };

    const wake = () => {
      lastActiveTime = performance.now();
      if (rafId === null && !document.hidden) {
        rafId = requestAnimationFrame(step);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    window.addEventListener('wheel', wake, { passive: true });
    window.addEventListener('touchmove', wake, { passive: true });
    window.addEventListener('keydown', wake, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', wake);
      window.removeEventListener('touchmove', wake);
      window.removeEventListener('keydown', wake);
      window.removeEventListener('scroll', wake);
      document.removeEventListener('visibilitychange', onVisibility);
      lenis.destroy();
    };
  }, [settings.enableSmoothScroll, settings.profile]);

  return <>{children}</>;
}
