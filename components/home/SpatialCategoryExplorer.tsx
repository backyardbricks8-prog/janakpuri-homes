'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROPERTY_IMAGES } from '@/lib/properties-data';
import { SafeImage } from '@/components/shared/SafeImage';

type TypologyKey = 'builder-floor' | 'apartment' | 'villa' | 'commercial';

interface TypologySpec {
  index: string;
  key: TypologyKey;
  label: string;
  filterParam: string;
  headline: string;
  summary: string;
  contextLine: string;
  image: string;
  alt: string;
}

const TYPOLOGIES: TypologySpec[] = [
  {
    index: '01',
    key: 'builder-floor',
    label: 'Luxury Builder Floors',
    filterParam: 'category=builder-floor',
    headline: 'Single-floor privacy on freehold plots.',
    summary:
      'Low-rise boutique residences across Blocks A, B, and C with dedicated elevator lobbies, stilt parking, and wide street frontage.',
    contextLine: '3 BHK & 4 BHK Freehold Floors · Blocks A, B & C',
    image: PROPERTY_IMAGES.c3OakBedroom,
    alt: 'Natural white-oak master wardrobe suite and marble floor inside a Block C3 luxury builder floor in Janakpuri',
  },
  {
    index: '02',
    key: 'apartment',
    label: 'DDA Pockets & Community Flats',
    filterParam: 'category=dda-flat',
    headline: 'Established gated pockets & family greens.',
    summary:
      'Mature DDA flat communities prized for walkable neighborhood parks, schools, dependable civic utilities, and metro connectivity.',
    contextLine: 'LIG, MIG & SFS Pockets · Freehold Conversion Review',
    image: PROPERTY_IMAGES.c4gLivingConsole,
    alt: 'Renovated DDA residence living area with backlit entertainment console and warm teak doors in Block C4G, Janakpuri',
  },
  {
    index: '03',
    key: 'villa',
    label: 'Independent Plots & Villas',
    filterParam: 'category=residential-apartment',
    headline: 'Freehold land parcels & private residences.',
    summary:
      'Rare independent houses and redevelopment plots along Janakpuri’s quietest avenues with full chain-of-title scrutiny.',
    contextLine: 'Independent Bungalows & Redevelopment Advisory',
    image: PROPERTY_IMAGES.c3FacadeExterior,
    alt: 'Sculptural concrete and timber louvered residential street facade in Block C3, Janakpuri, New Delhi',
  },
  {
    index: '04',
    key: 'commercial',
    label: 'Commercial Showrooms & Offices',
    filterParam: 'category=commercial',
    headline: 'High-street retail & District Centre suites.',
    summary:
      'Showrooms, professional clinics, and corporate offices positioned along Janakpuri West Metro and prime retail corridors.',
    contextLine: 'District Centre & Main Road Retail Formats',
    image: PROPERTY_IMAGES.janakpuriOfficeSuite,
    alt: 'Furnished 800 sq. ft. commercial office suite with frosted glass meeting partition and workstation bays in Janakpuri',
  },
];

export function SpatialCategoryExplorer() {
  const [selectedKey, setSelectedKey] = useState<TypologyKey>('builder-floor');
  const current = TYPOLOGIES.find((t) => t.key === selectedKey) || TYPOLOGIES[0];

  return (
    <section className="bg-[#F5F2EC] text-[#111111] py-24 lg:py-32 border-t border-[#111111]/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Residential & Commercial Typologies
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-[#111111] text-balance">
              Property formats shaped around how Janakpuri lives and works.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#111111]/70 leading-relaxed">
            Select a property typology below to inspect architectural characteristics and explore
            matching sale or lease mandates.
          </p>
        </div>

        {/* Interactive Typology Ledger + Architectural Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Typology Index */}
          <div className="lg:col-span-5 divide-y divide-[#111111]/12 border-t border-b border-[#111111]/12">
            {TYPOLOGIES.map((item) => {
              const active = item.key === selectedKey;
              return (
                <div key={item.key} className="py-5 first:pt-6 last:pb-6">
                  <button
                    type="button"
                    onClick={() => setSelectedKey(item.key)}
                    aria-expanded={active}
                    className="w-full text-left flex items-baseline justify-between gap-4 group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif text-xl tabular-nums transition-colors ${
                          active ? 'text-[#A6885E]' : 'text-[#111111]/40 group-hover:text-[#111111]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-serif text-2xl transition-colors ${
                          active
                            ? 'text-[#111111]'
                            : 'text-[#111111]/65 group-hover:text-[#111111]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span
                      className={`text-xs tracking-[0.12em] uppercase transition-opacity ${
                        active ? 'text-[#A6885E] opacity-100' : 'opacity-0 group-hover:opacity-60'
                      }`}
                    >
                      Active
                    </span>
                  </button>

                  {active && (
                    <div className="mt-4 pl-9 space-y-4">
                      <p className="text-sm text-[#111111]/75 leading-relaxed">{item.summary}</p>
                      <Link
                        href={`/properties?${item.filterParam}`}
                        className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#111111] hover:text-[#A6885E] transition-colors"
                      >
                        Explore {item.label}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Architectural Plate */}
          <div className="lg:col-span-7 space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E7E1D6]">
              <SafeImage
                key={current.key}
                src={current.image}
                alt={current.alt}
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#111111]/12 text-xs">
              <div className="space-y-0.5">
                <p className="font-serif text-xl text-[#111111]">{current.headline}</p>
                <p className="text-[#111111]/60">{current.contextLine}</p>
              </div>
              <Link
                href={`/properties?${current.filterParam}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                View Listings
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
