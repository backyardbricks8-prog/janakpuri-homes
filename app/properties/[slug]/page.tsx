import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, MapPin } from 'lucide-react';
import { PROPERTIES, getPropertyBySlug } from '@/lib/properties-data';
import { SITE_CONFIG } from '@/lib/site-config';
import { PropertyDetailGallery } from '@/components/properties/PropertyDetailGallery';
import { PropertyEnquiryPanel } from '@/components/properties/PropertyEnquiryPanel';

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    return { title: 'Property Not Found' };
  }

  return {
    title: `${property.title} (${property.block}, Janakpuri)`,
    description: `${property.subtitle}. ${property.description.slice(0, 140)}`,
    openGraph: {
      title: `${property.title} | Janakpuri Homes`,
      description: property.subtitle,
      type: 'article',
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: property.title,
    description: property.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.block,
      addressLocality: 'Janakpuri, New Delhi',
      postalCode: '110058',
      addressCountry: 'IN',
    },
    broker: {
      '@type': 'RealEstateAgent',
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneDisplay,
    },
  };

  return (
    <div className="bg-[#F5F2EC] text-[#111111] pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-10">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Property Collection
        </Link>

        {/* Property Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#111111]/12">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6885E]">
              <span>{property.transaction === 'sale' ? 'For Sale' : 'For Rent'}</span>
              <span aria-hidden="true">·</span>
              <span>{property.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{property.locality}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#111111] text-balance">
              {property.title}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/75">{property.subtitle}</p>
          </div>

          <div className="lg:col-span-4 lg:text-right space-y-1">
            <p className="text-xs tracking-[0.14em] uppercase text-[#A6885E]">
              Commercial Guidance
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#111111]">
              {property.priceDisplay}
            </p>
            <p className="text-xs text-[#111111]/65">{property.availabilityNote}</p>
          </div>
        </header>

        {/* Large Property Image Gallery */}
        <PropertyDetailGallery
          images={property.images}
          title={property.title}
          visualNotice={property.visualNotice}
        />

        {/* Specs + Description + Enquiry Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          <div className="lg:col-span-8 space-y-12">
            {/* Key Specification Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 bg-[#FFFFFF] border border-[#111111]/10 p-6 lg:p-8">
              <div className="space-y-1">
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]">
                  Property Type
                </span>
                <span className="block font-serif text-xl text-[#111111]">
                  {property.categoryLabel}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]">
                  Bedrooms / Layout
                </span>
                <span className="block font-serif text-xl text-[#111111]">
                  {property.bedrooms}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]">
                  Bathrooms
                </span>
                <span className="block font-serif text-xl text-[#111111]">
                  {property.bathrooms}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[#A6885E]">
                  Location
                </span>
                <span className="block font-serif text-xl text-[#111111]">{property.block}</span>
              </div>
            </div>

            {/* Area & Overview */}
            <section className="space-y-4">
              <h2 className="font-serif text-3xl text-[#111111]">Property Overview</h2>
              <p className="text-sm text-[#A6885E] font-medium">
                Area & Spatial Spec: {property.areaSpec}
              </p>
              <p className="text-base text-[#111111]/80 leading-relaxed">
                {property.description}
              </p>
            </section>

            {/* Advisory Highlights */}
            <section className="space-y-5 pt-6 border-t border-[#111111]/10">
              <h2 className="font-serif text-3xl text-[#111111]">Key Consultancy Highlights</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 bg-[#FFFFFF] border border-[#111111]/10 p-5 text-sm text-[#111111]/80 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#A6885E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Nearby Landmarks */}
            <section className="space-y-5 pt-6 border-t border-[#111111]/10">
              <h2 className="font-serif text-3xl text-[#111111]">
                Nearby Janakpuri Landmarks
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.nearbyLandmarks.map((lm) => (
                  <div
                    key={lm.name}
                    className="flex items-start gap-3 bg-[#FFFFFF] border border-[#111111]/10 p-5"
                  >
                    <MapPin className="w-4 h-4 text-[#A6885E] shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-[#111111]">{lm.name}</p>
                      <p className="text-xs text-[#111111]/65 mt-0.5">{lm.context}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <PropertyEnquiryPanel
              propertyTitle={property.title}
              block={property.block}
              transaction={property.transaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
