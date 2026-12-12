'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { PROPERTIES, type PropertyCategory, type TransactionType } from '@/lib/properties-data';
import { SafeImage } from '@/components/shared/SafeImage';

export function PropertiesExplorer() {
  const searchParams = useSearchParams();
  const key = searchParams.toString();

  const initialTx = (searchParams.get('transaction') as 'all' | TransactionType) || 'all';
  const initialCat = (searchParams.get('category') as 'all' | PropertyCategory) || 'all';
  const initialQ = searchParams.get('q') || '';

  return (
    <PropertiesExplorerInner
      key={key}
      initialTx={initialTx === 'sale' || initialTx === 'rent' ? initialTx : 'all'}
      initialCat={
        ['builder-floor', 'dda-flat', 'residential-apartment', 'commercial'].includes(initialCat)
          ? initialCat
          : 'all'
      }
      initialQ={initialQ}
    />
  );
}

function PropertiesExplorerInner({
  initialTx,
  initialCat,
  initialQ,
}: {
  initialTx: 'all' | TransactionType;
  initialCat: 'all' | PropertyCategory;
  initialQ: string;
}) {
  const [transaction, setTransaction] = useState<'all' | TransactionType>(initialTx);
  const [category, setCategory] = useState<'all' | PropertyCategory>(initialCat);
  const [block, setBlock] = useState<string>('all');
  const [query, setQuery] = useState<string>(initialQ);
  const [sortBy, setSortBy] = useState<'curated' | 'title' | 'block'>('curated');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PROPERTIES.filter((p) => {
      if (transaction !== 'all' && p.transaction !== transaction) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (block !== 'all' && p.block !== block) return false;
      if (q) {
        const hay = [
          p.title,
          p.subtitle,
          p.block,
          p.locality,
          p.categoryLabel,
          p.configurationLabel,
          p.description,
          ...p.nearbyLandmarks.map((l) => l.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'block') {
      return [...list].sort((a, b) => a.block.localeCompare(b.block));
    }
    return list;
  }, [transaction, category, block, query, sortBy]);

  const resetAll = () => {
    setTransaction('all');
    setCategory('all');
    setBlock('all');
    setQuery('');
    setSortBy('curated');
  };

  const hasActiveFilters =
    transaction !== 'all' || category !== 'all' || block !== 'all' || query.trim() !== '';

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="bg-[#FFFFFF] border border-[#111111]/10 p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Search Input */}
          <div className="md:col-span-5 space-y-1.5">
            <label
              htmlFor="collection-search"
              className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]"
            >
              Search Properties
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#111111]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="collection-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Block A, DDA, Builder Floor, Metro..."
                className="w-full h-[42px] pl-10 pr-9 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] placeholder:text-[#111111]/45 focus:outline-none focus:border-[#C6A77B]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#111111]/50 hover:text-[#111111]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Transaction Toggle */}
          <div className="md:col-span-3 space-y-1.5">
            <span className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]">
              Transaction
            </span>
            <div className="grid grid-cols-3 bg-[#F5F2EC] border border-[#111111]/15 p-0.5 h-[42px]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'sale', label: 'Sale' },
                  { id: 'rent', label: 'Rent' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTransaction(t.id)}
                  className={`text-xs font-medium transition-colors whitespace-nowrap ${
                    transaction === t.id
                      ? 'bg-[#111111] text-[#FFFFFF]'
                      : 'text-[#111111]/70 hover:text-[#111111]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Block Filter */}
          <div className="md:col-span-2 space-y-1.5">
            <label
              htmlFor="block-filter"
              className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]"
            >
              Janakpuri Block
            </label>
            <select
              id="block-filter"
              value={block}
              onChange={(e) => setBlock(e.target.value)}
              className="w-full h-[42px] px-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
            >
              <option value="all">All Blocks</option>
              <option value="Block A">Block A</option>
              <option value="Block B">Block B</option>
              <option value="Block C">Block C</option>
              <option value="District Centre">District Centre</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="md:col-span-2 space-y-1.5">
            <label
              htmlFor="sort-filter"
              className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]"
            >
              Sort Order
            </label>
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'curated' | 'title' | 'block')}
              className="w-full h-[42px] px-3 bg-[#F5F2EC] border border-[#111111]/15 text-sm text-[#111111] focus:outline-none focus:border-[#C6A77B]"
            >
              <option value="curated">Curated Order</option>
              <option value="block">By Block (A–Z)</option>
              <option value="title">By Title (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#111111]/10">
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#A6885E] mr-1" />
            {(
              [
                { id: 'all', label: 'All Types' },
                { id: 'builder-floor', label: 'Builder Floors' },
                { id: 'dda-flat', label: 'DDA Flats' },
                { id: 'residential-apartment', label: 'Residential' },
                { id: 'commercial', label: 'Commercial' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  category === cat.id
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'bg-[#F5F2EC] text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#111111]/65 tabular-nums">
            <span>
              Showing {filtered.length} of {PROPERTIES.length} formats
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="underline text-[#111111] hover:text-[#A6885E]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Honest Visual Disclosure */}
      <div className="bg-[#111111] text-[#F5F2EC] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <p className="text-[#F5F2EC]/85">
          Architectural imagery below illustrates residential and commercial property formats
          available through our advisory. Live unit availability and pricing are verified directly
          upon consultation.
        </p>
        <Link
          href="/contact?intent=enquiry"
          className="text-[#C6A77B] hover:underline whitespace-nowrap shrink-0 font-medium"
        >
          Request Live Inventory →
        </Link>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#111111]/10 p-12 text-center space-y-4">
          <h3 className="font-serif text-2xl text-[#111111]">
            No matching property formats found
          </h3>
          <p className="text-sm text-[#111111]/70 max-w-md mx-auto">
            Our off-market and daily Janakpuri mandates extend beyond what is displayed online.
            Reset filters or call +91 95990 99209 for bespoke options.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="px-6 py-2.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((property) => (
            <Link
              key={property.slug}
              href={`/properties/${property.slug}`}
              className="group block bg-[#FFFFFF] border border-[#111111]/10 hover:border-[#C6A77B] transition-colors"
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
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/60">
                  <span>{property.transaction === 'sale' ? 'For Sale' : 'For Rent'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.block}, Janakpuri</span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#111111] group-hover:text-[#A6885E] transition-colors">
                      {property.title}
                    </h2>
                    <p className="text-sm text-[#111111]/70">{property.subtitle}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#111111]/45 group-hover:text-[#A6885E] shrink-0 mt-1 transition-colors" />
                </div>

                <div className="pt-4 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111]/75">
                  <span>{property.bedrooms} · {property.bathrooms}</span>
                  <span className="font-medium text-[#111111]">{property.priceDisplay}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
