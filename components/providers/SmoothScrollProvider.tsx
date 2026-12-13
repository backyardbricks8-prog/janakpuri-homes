'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lowSpec = Boolean(nav.connection?.saveData) || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2);

    if (prefersReduced || !isDesktop || lowSpec) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    lenis.on('scroll', ScrollTrigger.update);
    ScrollTrigger.refresh();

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
  }, []);

  return <>{children}</>;
}
