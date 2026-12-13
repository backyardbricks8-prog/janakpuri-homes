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

  const lead = items[0];
  const rest = items.slice(1);

  return (
    <section className="bg-[#FFFFFF] text-[#111111] py-24 lg:py-32 border-t border-[#111111]/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-14 lg:space-y-16">
        {/* Header + Minimal Hairline Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#111111]/12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Curated Property Mandates
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-[#111111] text-balance">
              Selected residences and commercial spaces in Janakpuri.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured mandates"
            className="flex items-center gap-7 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'Featured' },
                { id: 'sale', label: 'For Sale' },
                { id: 'rent', label: 'For Rent' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-2 text-xs tracking-[0.14em] uppercase font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#111111]'
                      : 'text-[#111111]/45 hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#111111]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Lead Mandate */}
        {lead && (
          <Link
            href={`/properties/${lead.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[#111111]/12"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#F5F2EC]">
              <SafeImage
                src={lead.images[0]}
                alt={`${lead.title} — ${lead.visualNotice}`}
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6885E] tracking-[0.1em] uppercase">
                <span>Lead Mandate</span>
                <span aria-hidden="true">·</span>
                <span>{lead.transaction === 'sale' ? 'For Sale' : 'For Rent'}</span>
                <span aria-hidden="true">·</span>
                <span>{lead.block}</span>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-4xl leading-[1.12] text-[#111111] group-hover:text-[#A6885E] transition-colors">
                  {lead.title}
                </h3>
                <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                  {lead.subtitle}
                </p>
              </div>

              <dl className="divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10 text-xs">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#111111]/55 uppercase tracking-[0.1em]">Format</dt>
                  <dd className="text-[#111111] font-medium">{lead.configurationLabel}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#111111]/55 uppercase tracking-[0.1em]">Locality</dt>
                  <dd className="text-[#111111]">{lead.locality}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#111111]/55 uppercase tracking-[0.1em]">Guidance</dt>
                  <dd className="text-[#111111] font-medium">{lead.priceDisplay}</dd>
                </div>
              </dl>

              <span className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#111111] group-hover:text-[#A6885E] transition-colors">
                Inspect Property Dossier
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        )}

        {/* Unboxed Editorial Trio Below */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-start">
            {rest.map((property) => (
              <Link
                key={property.slug}
                href={`/properties/${property.slug}`}
                className="group block space-y-5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F2EC]">
                  <SafeImage
                    src={property.images[0]}
                    alt={`${property.title} — ${property.visualNotice}`}
                    sizes="(max-width: 768px) 100vw, 31vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/55">
                    <span>{property.transaction === 'sale' ? 'For Sale' : 'For Rent'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.block}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl leading-[1.18] text-[#111111] group-hover:text-[#A6885E] transition-colors">
                      {property.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#111111]/40 group-hover:text-[#A6885E] shrink-0 mt-1.5 transition-colors" />
                  </div>

                  <p className="text-sm text-[#111111]/70 leading-relaxed">
                    {property.subtitle}
                  </p>

                  <div className="pt-3 border-t border-[#111111]/10 flex items-center justify-between gap-2 text-xs text-[#111111]/75">
                    <span>{property.configurationLabel}</span>
                    <span className="font-medium text-[#111111]">{property.priceDisplay}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Quiet Editorial Disclosure & Archive Link */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111111]/12">
          <p className="text-xs text-[#111111]/60 max-w-xl">
            Original Janakpuri Homes & @janakpurihomes property photography shown above. Exact unit
            availability, floorplans, and commercial terms are briefed upon enquiry.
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
