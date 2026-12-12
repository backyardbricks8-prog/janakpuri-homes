import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PropertiesExplorer } from '@/components/properties/PropertiesExplorer';

export const metadata: Metadata = {
  title: 'Property Collection in Janakpuri',
  description:
    'Browse residential builder floors, DDA flats, independent homes, and commercial properties for sale and rent in Janakpuri, New Delhi.',
};

export default function PropertiesPage() {
  return (
    <div className="bg-[#F5F2EC] text-[#111111] pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
            Janakpuri Homes Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#111111] text-balance">
            Property Collection
          </h1>
          <p className="text-base text-[#111111]/75 leading-relaxed">
            Explore residential and commercial property mandates across Janakpuri Blocks A, B, C,
            and District Centre. Filter by sale or rent, property format, and neighborhood block.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="bg-[#FFFFFF] border border-[#111111]/10 p-12 text-center text-sm text-[#111111]/60">
              Loading property collection...
            </div>
          }
        >
          <PropertiesExplorer />
        </Suspense>
      </div>
    </div>
  );
}
