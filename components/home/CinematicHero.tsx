'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';

gsap.registerPlugin(ScrollTrigger);

export function CinematicHero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const [transaction, setTransaction] = useState<'all' | 'sale' | 'rent'>('all');
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 1024 || !sectionRef.current || !backdropRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { scale: 1.04, yPercent: 0 },
        {
          scale: 1,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (transaction !== 'all') params.set('transaction', transaction);
    if (category !== 'all') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : '/properties');
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] bg-[#111111] text-[#FFFFFF] flex flex-col justify-end overflow-hidden pt-24 sm:pt-28 pb-8 lg:pb-14"
    >
      {/* Authentic Janakpuri Builder Floor Photograph Backdrop */}
      <div ref={backdropRef} className="absolute inset-0 lg:will-change-transform">
        <SafeImage
          src={PROPERTY_IMAGES.c3FacadeExterior}
          alt="Contemporary Block C3 residential builder floor facade with sculpted concrete curves, vertical louvered timber gates, and greenery planters in Janakpuri, New Delhi"
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Calibrated Editorial Scrim Preserving Daylight Architecture Above & Crisp Text Legibility Below */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/55 to-[#111111]/35 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/35 to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-10 space-y-8 lg:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <motion.p
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] uppercase text-[#C6A77B]"
            >
              Janakpuri, New Delhi · Residential & Commercial Consultancy
            </motion.p>

            <motion.h1
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.35rem,5.2vw,4.6rem)] leading-[1.04] tracking-[-0.015em] font-normal text-[#FFFFFF] text-balance"
            >
              Find Your Place.
              <br />
              Discover Your Possibilities.
            </motion.h1>
          </div>

          <motion.div
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4 sm:space-y-5 lg:pb-1"
          >
            <p className="text-sm sm:text-base text-[#F5F2EC]/85 leading-relaxed">
              Exceptional homes. Prime locations. Trusted property expertise in Janakpuri.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors whitespace-nowrap"
              >
                Explore Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?intent=site-visit"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-white/30 text-[#FFFFFF] bg-[#111111]/60 hover:border-[#C6A77B] hover:text-[#C6A77B] transition-colors whitespace-nowrap"
              >
                Book a Site Visit
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Architectural Search Strip */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111111]/92 border border-white/15 p-4 lg:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          aria-label="Property search"
        >
          <div className="md:col-span-3 space-y-1.5">
            <span className="block text-[11px] tracking-[0.14em] uppercase text-[#C6A77B]">
              Purpose
            </span>
            <div className="grid grid-cols-3 border border-white/15 bg-[#181818]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'sale', label: 'Buy' },
                  { id: 'rent', label: 'Rent' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTransaction(tab.id)}
                  className={`py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    transaction === tab.id
                      ? 'bg-[#C6A77B] text-[#111111]'
                      : 'text-[#F5F2EC]/75 hover:text-[#FFFFFF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label
              htmlFor="hero-category"
              className="block text-[11px] tracking-[0.14em] uppercase text-[#C6A77B]"
            >
              Property Type
            </label>
            <select
              id="hero-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-[40px] px-3 bg-[#181818] border border-white/15 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A77B]"
            >
              <option value="all" className="bg-[#181818] text-[#FFFFFF]">
                All Categories
              </option>
              <option value="builder-floor" className="bg-[#181818] text-[#FFFFFF]">
                Builder Floors
              </option>
              <option value="dda-flat" className="bg-[#181818] text-[#FFFFFF]">
                DDA Flats
              </option>
              <option value="residential-apartment" className="bg-[#181818] text-[#FFFFFF]">
                Residential Homes
              </option>
              <option value="commercial" className="bg-[#181818] text-[#FFFFFF]">
                Commercial Spaces
              </option>
            </select>
          </div>

          <div className="md:col-span-4 space-y-1.5">
            <label
              htmlFor="hero-query"
              className="block text-[11px] tracking-[0.14em] uppercase text-[#C6A77B]"
            >
              Block or Landmark
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#F5F2EC]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="hero-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Block A, C5-B, District Centre, 3 BHK"
                className="w-full h-[40px] pl-9 pr-3 bg-[#181818] border border-white/15 text-sm text-[#FFFFFF] placeholder:text-[#F5F2EC]/40 focus:outline-none focus:border-[#C6A77B]"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-[40px] px-5 bg-[#F5F2EC] text-[#111111] hover:bg-[#C6A77B] transition-colors text-xs tracking-[0.1em] uppercase font-medium whitespace-nowrap"
            >
              Search
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
