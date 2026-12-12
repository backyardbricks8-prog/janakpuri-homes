'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';
import { usePerformanceProfile } from '@/lib/performance-profile';

const ArchitecturalHeroScene = dynamic(
  () => import('./ArchitecturalHeroScene').then((mod) => mod.ArchitecturalHeroScene),
  { ssr: false }
);

export function HeroCanvasWrapper({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const settings = usePerformanceProfile();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const invalidateRef = useRef<(() => void) | null>(null);
  const lastPointerTickRef = useRef(0);

  const [inViewport, setInViewport] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  // Pause and unmount off-screen hero 3D canvas to avoid multiple active WebGL contexts
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);

    const onVisibility = () => {
      setPageVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Wake demand-based 3D renderer when hero scroll progress changes
  useEffect(() => {
    if (!settings.enable3DHero || !inViewport) return;
    const onScroll = () => {
      invalidateRef.current?.();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [settings.enable3DHero, inViewport]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!settings.enable3DHero || !inViewport) return;
    const now = performance.now();
    if (now - lastPointerTickRef.current < 32) return;
    lastPointerTickRef.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    invalidateRef.current?.();
  };

  const shouldRender3D = settings.enable3DHero && inViewport && !contextLost;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#111111]"
    >
      {/* Optimized compressed WebP architectural backdrop — instant first paint & PERFORMANCE fallback */}
      <div className="absolute inset-0">
        <SafeImage
          src={PROPERTY_IMAGES.heroVilla}
          alt="Illustrative luxury modern Indian residential villa with travertine stone facade and landscaped water court"
          priority
          sizes="100vw"
          className="object-cover scale-[1.02] opacity-95"
        />
      </div>

      {/* Single active 3D scene mounted only while hero is visible in HIGH or BALANCED profiles */}
      {shouldRender3D && (
        <div className="absolute inset-0 opacity-90">
          <ArchitecturalHeroScene
            active={inViewport && pageVisible}
            settings={settings}
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            invalidateRef={invalidateRef}
            onContextLost={() => setContextLost(true)}
          />
        </div>
      )}

      {/* Measured contrast scrim for crisp WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-[#111111]/55 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111111]/80 via-[#111111]/30 to-transparent pointer-events-none"
      />
    </div>
  );
}
