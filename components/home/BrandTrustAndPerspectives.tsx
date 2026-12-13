import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { SafeImage } from '@/components/shared/SafeImage';
import { PROPERTY_IMAGES } from '@/lib/properties-data';

const WHY_PILLARS = [
  {
    num: '01',
    title: 'Block-Level Janakpuri Expertise',
    body: 'Dedicated local focus across Blocks A, B, C, D, and District Centre—understanding street widths, park orientation, and DDA pocket nuances.',
  },
  {
    num: '02',
    title: 'Direct Title & Documentation Diligence',
    body: 'Careful verification of freehold status, conveyance deeds, sanction plans, and chain of documents prior to formal commitments.',
  },
  {
    num: '03',
    title: 'Residential & Commercial Mandate Breadth',
    body: 'Single-point advisory for family builder floors, DDA flats, independent plots, and main-road commercial leasing.',
  },
  {
    num: '04',
    title: 'Accompanied Site Visits & Negotiation',
    body: 'Unhurried, scheduled inspections led directly from our C5-B/13A office with clear pricing communication between owner and buyer.',
  },
];

export function BrandTrustAndPerspectives() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Janakpuri Homes, I would like to schedule a property consultation at your Janakpuri office.'
  );

  return (
    <>
      {/* Editorial Monograph: Advisory Philosophy & Numbered Hairline Ledger */}
      <section className="bg-[#FFFFFF] text-[#111111] py-24 lg:py-32 border-t border-[#111111]/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Vertical 3:4 Architectural Plate (Seen Only Here on Homepage) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F2EC]">
                <SafeImage
                  src={PROPERTY_IMAGES.c1WalnutSalon}
                  alt="Fluted walnut ceiling and wall paneling opening onto steel-framed French doors inside a Block C1 Janakpuri residence"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs text-[#111111]/55 flex items-center justify-between border-t border-[#111111]/10 pt-3">
                <span>Block C1 Residence Study · @janakpurihomes</span>
                <span>Advisory Office: Street 3a</span>
              </p>
            </div>

            {/* Asymmetric Right Essay & 4-Row Hairline Ledger */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-5">
                <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
                  Why Janakpuri Homes
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-[#111111] text-balance">
                  Local market clarity built on direct neighborhood presence.
                </h2>
                <p className="text-base text-[#111111]/75 leading-relaxed max-w-2xl">
                  Real estate decisions in Janakpuri depend on granular street-by-street
                  context—knowing which lanes overlook quiet parks, how freehold conversions stand,
                  and how metro interchanges shape long-term demand. From our office at C5-B/13A,
                  Street Number 3a, we guide families, landlords, and commercial tenants with calm,
                  straightforward representation.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#111111] text-[#FFFFFF] hover:bg-[#C6A77B] hover:text-[#111111] transition-colors whitespace-nowrap"
                  >
                    Our Story & Approach
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium border border-[#111111]/25 text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>

              {/* Clean Hairline Ledger Instead of Boxed 4-Column Cards */}
              <div className="divide-y divide-[#111111]/12 border-t border-b border-[#111111]/12">
                {WHY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-1 font-serif text-xl text-[#A6885E] tabular-nums">
                      {pillar.num}
                    </span>
                    <h3 className="sm:col-span-5 font-serif text-xl text-[#111111]">
                      {pillar.title}
                    </h3>
                    <p className="sm:col-span-6 text-sm text-[#111111]/70 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Perspective Statement */}
      <section className="bg-[#F5F2EC] text-[#111111] py-20 lg:py-28 border-t border-[#111111]/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A6885E]">
              Client Perspectives
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-[#111111] text-balance">
              Trust earned through verified transactions, never invented quotes.
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-6">
            <p className="text-base sm:text-lg text-[#111111]/80 leading-relaxed">
              We deliberately do not display anonymous or fabricated online testimonials here.
              Families and commercial clients evaluating a mandate with Janakpuri Homes are welcome
              to meet our advisors at C5-B/13A, Street Number 3a, where transaction workflows and
              references are shared in confidence.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-[#111111]/12 text-xs text-[#111111]/65">
              <span>Transparent Title Verification</span>
              <span aria-hidden="true">·</span>
              <span>Direct Owner Introductions</span>
              <span aria-hidden="true">·</span>
              <span>Complete Registration Support</span>
            </div>
            <div>
              <Link
                href="/contact?intent=consultation"
                className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#111111] hover:text-[#A6885E] transition-colors"
              >
                Request a Private Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Invitation */}
      <section className="bg-[#111111] text-[#F5F2EC] py-20 lg:py-28 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A77B]">
              Begin Your Search in Janakpuri
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#FFFFFF] text-balance">
              Schedule a private site visit or property valuation.
            </h2>
            <p className="text-sm sm:text-base text-[#F5F2EC]/75">
              Visit us at {SITE_CONFIG.address} or reach our advisory desk directly via phone or
              WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact?intent=site-visit"
              className="inline-flex items-center gap-2 px-7 py-4 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors whitespace-nowrap"
            >
              Book a Site Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 text-xs tracking-[0.1em] uppercase font-medium border border-white/25 text-[#FFFFFF] hover:border-[#C6A77B] hover:text-[#C6A77B] transition-colors whitespace-nowrap"
            >
              WhatsApp Enquiry
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-4 text-xs tracking-[0.1em] uppercase font-medium text-[#F5F2EC]/85 hover:text-[#C6A77B] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
