import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About Janakpuri Homes',
  description:
    'Learn about Janakpuri Homes—trusted residential and commercial real estate consultancy headquartered at C5-B/13A, Street Number 3a, Janakpuri, New Delhi.',
};

const TRUST_PRINCIPLES = [
  {
    index: '01',
    title: 'Single-Neighborhood Focus',
    description:
      'Rather than stretching thin across distant corridors, our advisory centres deeply on Janakpuri—understanding lane orientation, park frontage, DDA pockets, and commercial footfall patterns.',
  },
  {
    index: '02',
    title: 'Clear Title & Document Verification',
    description:
      'Every buyer and landlord mandate is supported by thorough scrutiny of freehold conveyance deeds, MCD/DDA permissions, chain of ownership, and mutation records.',
  },
  {
    index: '03',
    title: 'Straightforward Valuation Guidance',
    description:
      'We ground expectations in active block-level comparables and recent neighborhood transactions—avoiding inflated promises or hidden brokerage terms.',
  },
  {
    index: '04',
    title: 'Personal Accountability at C5-B/13A',
    description:
      'From initial briefing to site visits and final registration, you work directly with our Janakpuri advisory office at Street Number 3a.',
  },
];

const LOCAL_POCKETS = [
  {
    title: 'Blocks A, B & C Residential Avenues',
    detail:
      'Guidance on independent residential plots, 2 to 4 BHK boutique builder floors, stilt-parking norms, park-facing orientations, and quiet residential lanes.',
  },
  {
    title: 'DDA Pockets & Community Flats',
    detail:
      'In-depth familiarity with DDA MIG, LIG, and SFS pockets—supporting freehold conversion checks, renovation assessments, and family rental placements.',
  },
  {
    title: 'District Centre & Commercial Spines',
    detail:
      'Advisory for offices, medical clinics, and retail storefronts along Janakpuri West Metro, Najafgarh Road, and neighborhood market centres.',
  },
  {
    title: 'Connectivity & Civic Anchors',
    detail:
      'Proximity mapping to Blue and Magenta Metro lines, schools, multi-specialty hospitals, Dilli Haat Janakpuri, and West Delhi arterial roads.',
  },
];

export default function AboutPage() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Janakpuri Homes, I would like to connect with your advisory team regarding property in Janakpuri.'
  );

  return (
    <div className="bg-[#F5F2EC] text-[#111111] pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-24">
        {/* Asymmetric Essay Header & Portrait Plate */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-8 pt-2">
            <div className="space-y-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
                About Janakpuri Homes
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#111111] text-balance">
                Trusted property counsel rooted in Janakpuri.
              </h1>
              <p className="text-base sm:text-lg text-[#111111]/80 leading-relaxed max-w-2xl">
                Janakpuri Homes is an independent real estate and property consultancy based at
                C5-B/13A, Street Number 3a, Janakpuri, New Delhi. We serve families, investors,
                landlords, and commercial enterprises navigating West Delhi’s most established
                residential and commercial enclave.
              </p>
              <p className="text-base text-[#111111]/75 leading-relaxed max-w-2xl">
                Whether evaluating a newly constructed boutique builder floor, verifying a freehold
                DDA flat, or structuring a commercial lease near District Centre, our focus remains
                unchanged: calm, accurate advice and transparent execution.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap"
              >
                Explore Property Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-[#111111]/25 text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap"
              >
                Connect on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E7E1D6]">
              <SafeImage
                src={PROPERTY_IMAGES.b1MasterSuite}
                alt="Furnished Block B1 Janakpuri master suite with upholstered headboard and full-height daylight balcony glazing"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
                className="object-cover"
              />
            </div>
            <p className="text-xs text-[#111111]/55 flex items-center justify-between border-t border-[#111111]/12 pt-3">
              <span>Block B1 Builder Floor · @janakpurihomes</span>
              <span>Janakpuri, New Delhi 110058</span>
            </p>
          </div>
        </section>

        {/* Local Market Expertise Hairline Directory */}
        <section className="bg-[#FFFFFF] p-8 lg:p-14 border-t border-b border-[#111111]/12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Local Market Expertise
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] text-[#111111] text-balance">
              Every Janakpuri block carries its own character and value rhythm.
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
            {LOCAL_POCKETS.map((pocket) => (
              <div
                key={pocket.title}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-5 font-serif text-xl text-[#111111]">
                  {pocket.title}
                </h3>
                <p className="sm:col-span-7 text-sm text-[#111111]/75 leading-relaxed">
                  {pocket.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Trust & Transparency Hairline Ledger */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Trust & Transparency
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-[#111111] text-balance">
              How we represent every residential and commercial mandate.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#111111]/12 border-t border-b border-[#111111]/12">
            {TRUST_PRINCIPLES.map((item) => (
              <article
                key={item.index}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-1 font-serif text-2xl text-[#A6885E] tabular-nums">
                  {item.index}
                </span>
                <h3 className="sm:col-span-4 font-serif text-2xl text-[#111111]">
                  {item.title}
                </h3>
                <p className="sm:col-span-7 text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Office Verification Strip */}
        <section className="bg-[#111111] text-[#F5F2EC] p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C6A77B]">
              Visit Our Office
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
              {SITE_CONFIG.brandName} · Janakpuri
            </h2>
            <p className="flex items-start gap-2 text-sm text-[#F5F2EC]/80 pt-1">
              <MapPin className="w-4 h-4 text-[#C6A77B] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors whitespace-nowrap"
            >
              Directions & Contact
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-white/25 text-[#FFFFFF] hover:border-[#C6A77B] transition-colors whitespace-nowrap tabular-nums"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
