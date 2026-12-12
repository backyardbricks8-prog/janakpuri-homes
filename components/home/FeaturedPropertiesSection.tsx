'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROPERTIES } from '@/lib/properties-data';
import { SafeImage } from '@/components/shared/SafeImage';

export function FeaturedPropertiesSection() {
  const [filter, setFilter] = useState<'all' | 'sale' | 'rent'>('all');

  const items = PROPERTIES.filter((p) =>
    filter === 'all' ? p.featured : p.transaction === filter
  ).slice(0, 4);

  return (
    <section className="bg-[#FFFFFF] text-[#111111] py-20 lg:py-28 border-t border-[#111111]/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Curated Property Mandates
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#111111] text-balance">
              Featured residences and commercial formats in Janakpuri.
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F5F2EC] border border-[#111111]/10 self-start">
            {(
              [
                { id: 'all', label: 'Featured' },
                { id: 'sale', label: 'For Sale' },
                { id: 'rent', label: 'For Rent' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'text-[#111111]/70 hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((property) => (
            <Link
              key={property.slug}
              href={`/properties/${property.slug}`}
              className="group block bg-[#F5F2EC] border border-[#111111]/10 hover:border-[#C6A77B] transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={property.images[0]}
                  alt={`${property.title} — ${property.visualNotice}`}
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-7 lg:p-8 space-y-4">
                {/* Zero-pill clean typographic metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/60">
                  <span>{property.transaction === 'sale' ? 'For Sale' : 'For Rent'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.block}, Janakpuri</span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#111111] group-hover:text-[#A6885E] transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-sm text-[#111111]/70">{property.subtitle}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#111111]/45 group-hover:text-[#A6885E] shrink-0 mt-1 transition-colors" />
                </div>

                <div className="pt-4 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111]/75">
                  <span>{property.configurationLabel}</span>
                  <span className="font-medium text-[#111111]">{property.priceDisplay}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111111]/10">
          <p className="text-xs text-[#111111]/60 max-w-xl">
            Photography shown above is illustrative of architectural finishes across Janakpuri.
            Exact floor availability, built-up areas, and commercial quotes are shared upon enquiry.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#111111] hover:text-[#A6885E] transition-colors whitespace-nowrap"
          >
            View Complete Collection
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
