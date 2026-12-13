import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/site-config';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';

export const metadata: Metadata = {
  title: 'Real Estate Consultancy Services',
  description:
    'Buying, selling, rental assistance, commercial leasing, investment consultation, documentation support, and site visit assistance in Janakpuri, New Delhi.',
};

const SERVICES = [
  {
    index: '01',
    title: 'Buying Properties',
    summary:
      'Curated shortlisting of verified builder floors, DDA flats, and independent homes across Janakpuri matched to your family layout, budget, and preferred block.',
    deliverables: [
      'Block-by-block property comparison and site screening',
      'Direct negotiation with property owners and builders',
      'Preliminary title, freehold status, and chain-of-document checks',
    ],
  },
  {
    index: '02',
    title: 'Selling Properties',
    summary:
      'Structured representation for homeowners and plot owners looking to sell residential or commercial assets in Janakpuri with serious, pre-screened buyers.',
    deliverables: [
      'Realistic market valuation grounded in current block comparables',
      'Discreet outreach to active qualified buyer mandates',
      'Coordinated inspections and milestone-based closing support',
    ],
  },
  {
    index: '03',
    title: 'Rental Assistance',
    summary:
      'Smooth residential leasing for families, professionals, and landlords across furnished and unfurnished builder floors and DDA residences.',
    deliverables: [
      'Tenant and landlord verification aligned with residential norms',
      'Clear rent agreement drafting, deposit terms, and renewal clauses',
      'Fast scheduling of park-facing and metro-accessible home tours',
    ],
  },
  {
    index: '04',
    title: 'Commercial Leasing',
    summary:
      'Dedicated advisory for retail showrooms, healthcare clinics, coaching spaces, and office floorplates in District Centre and main Janakpuri markets.',
    deliverables: [
      'Catchment, visibility, and parking assessment by micro-location',
      'Commercial lease structuring (lock-in, escalation, fit-out periods)',
      'Zoning and permitted commercial activity guidance',
    ],
  },
  {
    index: '05',
    title: 'Investment Consultation',
    summary:
      'Long-term capital preservation and rental-yield strategy tailored to West Delhi’s redevelopment cycles and metro-corridor appreciation.',
    deliverables: [
      'Comparative review of plots, builder floors, and pre-leased commercial units',
      'Liquidity, redevelopment potential, and holding-horizon analysis',
      'Portfolio diversification insights within Janakpuri & surrounding pockets',
    ],
  },
  {
    index: '06',
    title: 'Documentation Support',
    summary:
      'End-to-end administrative coordination so buyers, sellers, and tenants complete transactions with clarity and statutory compliance.',
    deliverables: [
      'Sale Deed, Agreement to Sell, GPA/Conveyance & Mutation guidance',
      'Lease registration and society/RWA formalities coordination',
      'Home-loan paperwork alignment with banking and legal teams',
    ],
  },
  {
    index: '07',
    title: 'Site Visit Assistance',
    summary:
      'Scheduled, accompanied property walkthroughs organized around your calendar from our C5-B/13A, Street Number 3a office.',
    deliverables: [
      'Pre-screened multi-property tour itineraries in a single visit',
      'On-site inspection of natural light, approach roads, and parking',
      'Immediate post-visit briefing on ownership history and terms',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#F5F2EC] text-[#111111] pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-24">
        {/* Header Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Advisory & Consultancy Services
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#111111] text-balance">
              Comprehensive real estate representation in Janakpuri.
            </h1>
            <p className="text-base text-[#111111]/75 leading-relaxed max-w-xl">
              Every stage of a property decision—from initial neighborhood discovery and site visits
              to legal documentation and closing—is handled directly by our Janakpuri consultancy
              team.
            </p>
            <div className="pt-2">
              <Link
                href="/contact?intent=consultation"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap"
              >
                Schedule a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden bg-[#E7E1D6]">
            <SafeImage
              src={PROPERTY_IMAGES.c1RenovatedSuite}
              alt="Daylight renovated builder-floor bedroom suite opening onto a private balcony in Block C1, Janakpuri"
              sizes="(max-width: 1024px) 100vw, 48vw"
              priority
              className="object-cover"
            />
          </div>
        </section>

        {/* Museum-Grade Hairline Services Ledger */}
        <section className="bg-[#FFFFFF] px-6 sm:px-10 lg:px-14 py-6 border-t border-b border-[#111111]/12 divide-y divide-[#111111]/12">
          {SERVICES.map((service) => {
            const waHref = buildWhatsAppUrl(
              `Hello Janakpuri Homes, I would like assistance with ${service.title} in Janakpuri.`
            );

            return (
              <article
                key={service.index}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="block font-serif text-2xl text-[#A6885E] tabular-nums">
                    {service.index}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#111111]">
                    {service.title}
                  </h2>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#111111]/70">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#A6885E] mt-0.5">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-start">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="w-full sm:w-auto lg:w-52 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-[0.08em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap"
                  >
                    Request Service
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto lg:w-52 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-[0.08em] uppercase font-medium border border-[#111111]/20 text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap"
                  >
                    WhatsApp Advisor
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
