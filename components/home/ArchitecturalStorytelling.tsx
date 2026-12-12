'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';
import { usePerformanceProfile } from '@/lib/performance-profile';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapter {
  index: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    kicker: 'Luxury Builder Floors',
    title: 'Architectural privacy on tree-lined Janakpuri avenues.',
    description:
      'Independent floorplate living with dedicated stilt parking, elevator lobbies, and expansive limestone balconies tailored for multi-generational Delhi families.',
    image: PROPERTY_IMAGES.builderFloor,
    alt: 'Illustrative 4-storey contemporary builder floor exterior with warm limestone and brass balconies',
  },
  {
    index: '02',
    kicker: 'Expansive Living Salons',
    title: 'Natural light framed by honed stone and quiet proportions.',
    description:
      'Floor-to-ceiling glazing opens reception salons onto private greens, balancing generous entertaining scale with peaceful everyday living.',
    image: PROPERTY_IMAGES.livingRoom,
    alt: 'Illustrative luxury modern Indian living room with travertine flooring and floor-to-ceiling windows',
  },
  {
    index: '03',
    kicker: 'Contemporary Kitchens',
    title: 'Crafted culinary islands for effortless family hosting.',
    description:
      'Clean architectural lines, smoked timber joinery, and sunlit dining extensions designed around modern urban routines.',
    image: PROPERTY_IMAGES.kitchenDining,
    alt: 'Illustrative modern luxury kitchen and dining space with bookmatched marble island',
  },
  {
    index: '04',
    kicker: 'Private Master Suites',
    title: 'Calm residential sanctuaries above the neighborhood canopy.',
    description:
      'Restful bedroom proportions, warm oak textures, and terrace access creating an unhurried retreat in the heart of West Delhi.',
    image: PROPERTY_IMAGES.masterSuite,
    alt: 'Illustrative serene luxury master bedroom suite with fluted oak paneling and landscaped terrace view',
  },
  {
    index: '05',
    kicker: 'Commercial Arcades',
    title: 'High-visibility storefronts and executive suites near District Centre.',
    description:
      'Strategic retail bays and modern office floorplates positioned along Janakpuri’s established metro and arterial trade corridors.',
    image: PROPERTY_IMAGES.commercialHub,
    alt: 'Illustrative contemporary commercial building and retail showroom facade at dusk',
  },
];

export function ArchitecturalStorytelling() {
  const settings = usePerformanceProfile();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024;
    if (settings.profile === 'performance' || !isDesktop || !triggerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: () => `+=${STORY_CHAPTERS.length * 60}%`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            STORY_CHAPTERS.length - 1,
            Math.floor(self.progress * STORY_CHAPTERS.length)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [settings.profile]);

  const current = STORY_CHAPTERS[activeIndex];

  return (
    <section
      id="showcase"
      ref={containerRef}
      className="bg-[#111111] text-[#F5F2EC] border-t border-white/10"
    >
      {/* Desktop Pinned Apple-Style Storytelling */}
      <div
        ref={triggerRef}
        className="hidden lg:flex min-h-screen max-w-[1400px] mx-auto px-10 py-24 items-center gap-16"
      >
        <div className="w-5/12 space-y-8">
          <div className="space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A77B]">
              Architectural Visual Experience
            </p>
            <p className="text-xs text-[#F5F2EC]/55">
              Illustrative architectural studies · Verified listings confirmed on enquiry
            </p>
          </div>

          <div className="space-y-5 min-h-[240px]">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C6A77B] tabular-nums">
              {current.index} / 0{STORY_CHAPTERS.length} · {current.kicker}
            </p>
            <h2 className="font-serif text-4xl xl:text-5xl leading-[1.12] text-[#FFFFFF] text-balance">
              {current.title}
            </h2>
            <p className="text-base text-[#F5F2EC]/75 leading-relaxed max-w-md">
              {current.description}
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 grid grid-cols-5 gap-2">
            {STORY_CHAPTERS.map((chapter, idx) => (
              <button
                key={chapter.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left py-2 transition-colors border-t-2 ${
                  idx === activeIndex
                    ? 'border-[#C6A77B] text-[#FFFFFF]'
                    : 'border-white/15 text-[#F5F2EC]/45 hover:text-[#F5F2EC]/80'
                }`}
              >
                <span className="block text-xs tabular-nums">{chapter.index}</span>
                <span className="block text-[11px] truncate mt-0.5">{chapter.kicker}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="w-7/12 relative h-[68vh] overflow-hidden border border-white/10 bg-[#181818]">
          {STORY_CHAPTERS.map((chapter, idx) => {
            // Only mount active + immediate neighbor frames to minimize decoded GPU image layers
            if (Math.abs(idx - activeIndex) > 1) return null;
            const isActive = idx === activeIndex;
            return (
              <div
                key={chapter.index}
                className="absolute inset-0 transition-[opacity,transform] duration-500 ease-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'scale(1)' : 'scale(1.03)',
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
              >
                <SafeImage
                  src={chapter.image}
                  alt={chapter.alt}
                  sizes="58vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/65 via-transparent to-transparent"
                />
              </div>
            );
          })}

          <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between text-xs text-[#F5F2EC]/85">
            <span>{current.kicker}</span>
            <span>Illustrative Visual</span>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Sequence */}
      <div className="lg:hidden px-6 py-16 space-y-12">
        <div className="space-y-3">
          <p className="text-xs tracking-[0.2em] uppercase text-[#C6A77B]">
            Architectural Visual Experience
          </p>
          <h2 className="font-serif text-3xl text-[#FFFFFF]">
            Spaces Crafted for Janakpuri Living
          </h2>
          <p className="text-xs text-[#F5F2EC]/60">
            Illustrative architectural studies · Verified listings confirmed on enquiry
          </p>
        </div>

        <div className="space-y-12">
          {STORY_CHAPTERS.map((chapter) => (
            <article key={chapter.index} className="space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10">
                <SafeImage
                  src={chapter.image}
                  alt={chapter.alt}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#C6A77B] tabular-nums">
                {chapter.index} · {chapter.kicker}
              </p>
              <h3 className="font-serif text-2xl text-[#FFFFFF]">{chapter.title}</h3>
              <p className="text-sm text-[#F5F2EC]/75 leading-relaxed">{chapter.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
