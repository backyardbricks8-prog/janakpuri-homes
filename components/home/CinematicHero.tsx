'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { HeroCanvasWrapper } from '@/components/three/HeroCanvasWrapper';
import { usePerformanceProfile } from '@/lib/performance-profile';

gsap.registerPlugin(ScrollTrigger);

export function CinematicHero() {
  const router = useRouter();
  const settings = usePerformanceProfile();
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);

  const [transaction, setTransaction] = useState<'all' | 'sale' | 'rent'>('all');
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!settings.enable3DHero || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [settings.enable3DHero]);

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
      className="relative min-h-screen bg-[#111111] text-[#FFFFFF] flex flex-col justify-end overflow-hidden pt-28 pb-12 lg:pb-16"
    >
      <HeroCanvasWrapper scrollProgressRef={scrollProgressRef} />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-10 space-y-10 lg:space-y-12">
        <div className="max-w-3xl space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs tracking-[0.2em] uppercase text-[#C6A77B]"
          >
            Janakpuri, New Delhi · Residential & Commercial Consultancy
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1.06] tracking-[-0.015em] font-normal text-[#FFFFFF] text-balance"
          >
            Find Your Place.
            <br />
            Discover Your Possibilities.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#F5F2EC]/85 max-w-xl leading-relaxed"
          >
            Exceptional homes. Prime locations. Trusted property expertise in Janakpuri.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link
              href="/properties"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors whitespace-nowrap"
            >
              Explore Properties
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?intent=site-visit"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-white/30 text-[#FFFFFF] bg-[#111111]/55 hover:border-[#C6A77B] hover:text-[#C6A77B] transition-colors whitespace-nowrap"
            >
              Book a Site Visit
            </Link>
          </motion.div>
        </div>

        {/* Working Property Search Bar */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111111]/90 border border-white/15 p-4 lg:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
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
              <option value="all" className="bg-[#181818] text-[#FFFFFF]">All Categories</option>
              <option value="builder-floor" className="bg-[#181818] text-[#FFFFFF]">Builder Floors</option>
              <option value="dda-flat" className="bg-[#181818] text-[#FFFFFF]">DDA Flats</option>
              <option value="residential-apartment" className="bg-[#181818] text-[#FFFFFF]">Residential Homes</option>
              <option value="commercial" className="bg-[#181818] text-[#FFFFFF]">Commercial Spaces</option>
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
