'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';

gsap.registerPlugin(ScrollTrigger);

const INSTAGRAM_GALLERY_PLATES = [
  {
    index: '03',
    src: PROPERTY_IMAGES.b1DrawingDining,
    title: 'Block B1 Furnished Drawing & Dining',
    caption: '@janakpurihomes · Bookmatched stone accent wall, bespoke sofas & sculptural dining illumination',
    alt: 'Furnished drawing and dining hall in Block B1 Janakpuri with custom beige sofas, bookmatched stone wall paneling, and brass dining fixture',
    href: '/properties/block-a-luxury-builder-floor-mandate',
  },
  {
    index: '04',
    src: PROPERTY_IMAGES.b1Kitchen,
    title: 'Block B1 Modular Culinary Suite',
    caption: '@janakpurihomes · High-gloss white cabinetry, Nero Marquina veined quartz & fluted walnut storage',
    alt: 'Contemporary U-shaped white lacquer modular kitchen with dark veined stone backsplash and walnut overhead glass cabinetry in Block B1 Janakpuri',
    href: '/properties/block-a-luxury-builder-floor-mandate',
  },
  {
    index: '05',
    src: PROPERTY_IMAGES.c1ChandelierHall,
    title: 'Block C1 Residence Gallery Hall',
    caption: '@janakpurihomes · Fluted wainscoting, vein-matched Italian marble flooring & brass cove ceiling',
    alt: 'Grand Block C1 Janakpuri residential hall with grey marble flooring, brass-trimmed ceiling cove, floral crystal chandelier, and balcony doors',
    href: '/properties/block-c2-contemporary-villa-redevelopment',
  },
] as const;

export function ArchitecturalStorytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const secondaryFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 1024 || !sectionRef.current || !secondaryFrameRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        secondaryFrameRef.current,
        { y: 28 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="bg-[#F5F2EC] text-[#111111] py-24 lg:py-36 border-t border-[#111111]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-16 lg:space-y-24">
        {/* Asymmetric Essay Lead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-12 border-b border-[#111111]/12">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Original Photography & Gallery
            </p>
            <p className="text-xs text-[#111111]/60">
              Janakpuri Homes Portfolio · @janakpurihomes Archive
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] leading-[1.12] text-[#111111] text-balance">
              Real residences documented across Janakpuri’s avenues—crafted for natural light,
              spatial calm, and enduring family living.
            </h2>
          </div>
        </div>

        {/* Staggered Asymmetric Architectural Plates (01 & 02) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Portrait Plate (3:4) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E7E1D6]">
              <SafeImage
                src={PROPERTY_IMAGES.c3TimberBalcony}
                alt="Covered timber-slat ceiling balcony verandah with stone flooring looking out toward residential streets in Block C3, Janakpuri"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="pt-2 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#111111]/55 border-b border-[#111111]/12 pb-3">
                <span className="tracking-[0.14em] uppercase text-[#A6885E]">
                  01 · Verandah & Street Sightlines
                </span>
                <span>Block C3 · Janakpuri</span>
              </div>
              <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                Developed with generous internal parks, wide service lanes, and walkable market
                squares, Janakpuri remains rare among West Delhi neighborhoods for its balance of
                low-rise privacy and metro connectivity.
              </p>
            </div>
          </div>

          {/* Right Offset Landscape Plate (4:3) */}
          <div
            ref={secondaryFrameRef}
            className="lg:col-span-6 lg:col-start-7 lg:mt-20 space-y-6 lg:will-change-transform"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7E1D6]">
              <SafeImage
                src={PROPERTY_IMAGES.c3MarbleLiving}
                alt="Expansive daylight living room in Block C3 Janakpuri featuring pale veined marble flooring and full-height balcony glazing overlooking neighborhood trees"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="pt-2 space-y-5">
              <div className="flex items-center justify-between text-xs text-[#111111]/55 border-b border-[#111111]/12 pb-3">
                <span className="tracking-[0.14em] uppercase text-[#A6885E]">
                  02 · Daylight Living Volume
                </span>
                <span>Block C3 Residence Shoot</span>
              </div>
              <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed max-w-xl">
                We screen residences on street width, orientation, stilt-parking practicality,
                and document clarity—introducing families only to homes photographed firsthand
                across Janakpuri.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#111111] hover:text-[#A6885E] transition-colors"
              >
                Read Our Local Perspective
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Editorial @janakpurihomes Instagram Photographic Archive (4:5 Native Portrait Trio) */}
        <div className="pt-16 lg:pt-20 border-t border-[#111111]/12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
                Selected Interior Study · @janakpurihomes
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl leading-[1.16] text-[#111111] text-balance">
                Architectural details from our recent B1 & C1 Block residential mandates.
              </h3>
            </div>
            <a
              href="https://www.instagram.com/janakpurihomes/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#111111] hover:text-[#A6885E] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              Follow @janakpurihomes
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-start">
            {INSTAGRAM_GALLERY_PLATES.map((plate) => (
              <Link key={plate.index} href={plate.href} className="group block space-y-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E7E1D6]">
                  <SafeImage
                    src={plate.src}
                    alt={plate.alt}
                    sizes="(max-width: 768px) 100vw, 31vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs text-[#A6885E]">
                    <span className="tracking-[0.14em] uppercase">{plate.index} · Original Reel Plate</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#111111]/45 group-hover:text-[#A6885E] transition-colors" />
                  </div>
                  <h4 className="font-serif text-xl text-[#111111] group-hover:text-[#A6885E] transition-colors">
                    {plate.title}
                  </h4>
                  <p className="text-xs text-[#111111]/65 leading-relaxed">{plate.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
