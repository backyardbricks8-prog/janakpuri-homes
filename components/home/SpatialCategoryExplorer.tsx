'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { SpatialCategoryKey } from '@/components/three/CategorySpatialStage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';
import { SafeImage } from '@/components/shared/SafeImage';
import {
  setPerformanceProfileOverride,
  usePerformanceProfile,
  type PerformanceProfile,
} from '@/lib/performance-profile';

const CategorySpatialStage = dynamic(
  () => import('@/components/three/CategorySpatialStage').then((mod) => mod.CategorySpatialStage),
  { ssr: false }
);

interface CategorySpec {
  key: SpatialCategoryKey;
  label: string;
  filterParam: string;
  headline: string;
  summary: string;
  image: string;
  alt: string;
}

const CATEGORIES: CategorySpec[] = [
  {
    key: 'builder-floor',
    label: 'Luxury Builder Floors',
    filterParam: 'category=builder-floor',
    headline: 'Single-floor privacy on freehold plots.',
    summary:
      'Low-rise boutique residences across Blocks A, B, and C with dedicated elevator lobbies, stilt parking, and wide street frontage.',
    image: PROPERTY_IMAGES.builderFloor,
    alt: 'Illustrative contemporary builder floor residence',
  },
  {
    key: 'apartment',
    label: 'Residential Apartments & DDA',
    filterParam: 'category=dda-flat',
    headline: 'Established gated pockets & family greens.',
    summary:
      'Mature DDA flat communities and residential floors prized for walkable neighborhood parks, schools, and metro access.',
    image: PROPERTY_IMAGES.livingRoom,
    alt: 'Illustrative modern residential apartment living space',
  },
  {
    key: 'villa',
    label: 'Contemporary Villas & Plots',
    filterParam: 'category=residential-apartment',
    headline: 'Independent land parcels & private residences.',
    summary:
      'Rare independent houses and freehold redevelopment plots across Janakpuri’s quietest residential avenues.',
    image: PROPERTY_IMAGES.heroVilla,
    alt: 'Illustrative contemporary villa facade',
  },
  {
    key: 'commercial',
    label: 'Commercial Properties',
    filterParam: 'category=commercial',
    headline: 'High-street retail & District Centre suites.',
    summary:
      'Showrooms, professional clinics, and corporate offices positioned along Janakpuri’s prime commercial arteries.',
    image: PROPERTY_IMAGES.commercialHub,
    alt: 'Illustrative commercial building storefront',
  },
];

export function SpatialCategoryExplorer() {
  const [selectedKey, setSelectedKey] = useState<SpatialCategoryKey>('builder-floor');
  const settings = usePerformanceProfile();
  const current = CATEGORIES.find((c) => c.key === selectedKey) || CATEGORIES[0];

  const fallbackVisual = (
    <div className="relative w-full h-full overflow-hidden">
      <SafeImage
        src={current.image}
        alt={current.alt}
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/20 to-transparent"
      />
    </div>
  );

  return (
    <section className="bg-[#F5F2EC] text-[#111111] py-20 lg:py-28 border-t border-[#111111]/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Residential & Commercial Typologies
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#111111] text-balance">
              Explore spatial formats across Janakpuri.
            </h2>
          </div>

          <div className="space-y-2 lg:text-right">
            <p className="text-xs tracking-[0.14em] uppercase text-[#111111]/60">
              Visual Mode · {settings.label}
            </p>
            <div className="inline-flex items-center border border-[#111111]/15 bg-[#FFFFFF] p-0.5">
              {(
                [
                  { id: 'high', label: 'High' },
                  { id: 'balanced', label: 'Balanced' },
                  { id: 'performance', label: 'Performance' },
                ] as { id: PerformanceProfile; label: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setPerformanceProfileOverride(mode.id)}
                  className={`px-3 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    settings.profile === mode.id
                      ? 'bg-[#111111] text-[#FFFFFF]'
                      : 'text-[#111111]/65 hover:text-[#111111]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#111111]/12 pb-4">
          {CATEGORIES.map((cat) => {
            const active = cat.key === selectedKey;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedKey(cat.key)}
                className={`px-5 py-2.5 text-xs tracking-[0.08em] uppercase font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#111111]/75 border border-[#111111]/12 hover:border-[#111111]/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3D Massing Stage (or high-efficiency WebP in Performance mode) + Photography Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[460px] bg-[#141414] overflow-hidden border border-[#111111]/15">
            {settings.enable3DCategoryStage ? (
              <CategorySpatialStage
                activeCategory={selectedKey}
                fallbackVisual={fallbackVisual}
              />
            ) : (
              fallbackVisual
            )}
            <div className="absolute top-4 left-5 z-10 text-[11px] tracking-[0.14em] uppercase text-[#C6A77B] bg-[#111111]/85 px-3 py-1.5">
              {settings.enable3DCategoryStage ? '3D Spatial Typology' : 'Architectural Study'} ·{' '}
              {current.label}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#111111]/10 flex flex-col justify-between">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <SafeImage
                src={current.image}
                alt={current.alt}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 lg:p-10 space-y-5">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.14em] uppercase text-[#A6885E]">
                  {current.label} · Illustrative Format
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#111111]">
                  {current.headline}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                {current.summary}
              </p>
              <div className="pt-2">
                <Link
                  href={`/properties?${current.filterParam}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap"
                >
                  View {current.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
